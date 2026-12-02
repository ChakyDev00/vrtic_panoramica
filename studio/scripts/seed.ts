import { getCliClient } from "sanity/cli";
import { readFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { galleryPhotos, homeGalleryPhotos } from "../../app/data/gallery";
import { newsPosts, type NewsSection } from "../../app/data/news";
import { teamGroups } from "../../app/data/team";
import { demoMenu } from "../../app/data/menu";
import { demoRecipes } from "../../app/data/recipes";

// This import deliberately creates drafts. The local presentation includes stock
// portraits and illustrative copy; an editor reviews each record before Publish.
const client = getCliClient({ apiVersion: "2026-11-01" }).withConfig({ useCdn: false, perspective: "raw" });
if (client.config().projectId !== "l5bwhvuy" || client.config().dataset !== "production") {
  throw new Error("The seed is restricted to Panoramica production.");
}
const publicDir = resolve(import.meta.dirname, "../../public");
const recipesOnly = process.argv.includes("--recipes-only");
const existing = await client.fetch<{ sourceKey?: string }[]>(`*[_type in ["galleryPhoto", "newsPost", "teamMember", "recipe"]]{sourceKey}`);
const keys = new Set(existing.map(row => row.sourceKey));
let created = 0;
let skipped = 0;

async function uploadImage(path: string, alt: string) {
  const absolute = resolve(publicDir, path.replace(/^\/+/, ""));
  if (!absolute.startsWith(publicDir + "/") && !absolute.startsWith(publicDir + "\\")) throw new Error("Image must be inside public.");
  const asset = await client.assets.upload("image", await readFile(absolute), { filename: basename(absolute) });
  return { _type: "contentImage", asset: { _type: "reference", _ref: asset._id }, alt };
}

async function createDraft(type: string, key: string, fields: () => Promise<Record<string, unknown>>) {
  if (keys.has(key)) { skipped++; return; }
  // The trailing dot asks Sanity to generate the ID; no slug-derived document IDs.
  await client.create({ _id: "drafts.", _type: type, sourceKey: key, ...await fields() });
  keys.add(key);
  created++;
}

function sectionBlocks(sections: NewsSection[]) {
  let index = 0;
  const block = (text: string, style = "normal", list = false) => ({
    _type: "block", _key: `block-${index++}`, style, markDefs: [],
    ...(list ? { listItem: "bullet", level: 1 } : {}),
    children: [{ _type: "span", _key: "text", text, marks: [] }],
  });
  return sections.flatMap(section => [
    block(section.heading, "h2"), ...section.paragraphs.map(text => block(text)),
    ...(section.items || []).map(text => block(text, "normal", true)),
    ...(section.quote ? [block(section.quote, "blockquote")] : []),
  ]);
}

async function seedOtherContent() {
  for (const [index, photo] of galleryPhotos.entries()) {
    await createDraft("galleryPhoto", `gallery:${photo.id}`, async () => {
      const homeIndex = homeGalleryPhotos.findIndex(item => item.id === photo.id);
      return {
        image: await uploadImage(photo.src, photo.alt), caption: photo.caption,
        category: photo.category, locationId: photo.locationId, order: (index + 1) * 10,
        ...(homeIndex < 0 ? {} : { homeOrder: homeIndex + 1 }),
        ...(photo.activityIds ? { activityIds: photo.activityIds } : {}),
        ...(photo.activityDescription ? { activityDescription: photo.activityDescription } : {}),
      };
    });
  }
  for (const post of newsPosts) {
    await createDraft("newsPost", `news:${post.slug}`, async () => ({
      title: post.title, slug: { _type: "slug", current: post.slug },
      publishedAt: post.publishedAt, category: post.category, excerpt: post.excerpt,
      image: await uploadImage(post.image, post.imageAlt), body: sectionBlocks(post.sections),
    }));
  }
  for (const group of teamGroups) {
    for (const [index, member] of group.members.entries()) {
      await createDraft("teamMember", `team:${group.id}:${index}`, async () => ({
        name: member.name, title: member.title, profession: group.id, description: member.text,
        image: await uploadImage(member.photo, `Portret: ${member.name}`), order: (index + 1) * 10,
      }));
    }
  }
  const menuExists = (await client.getDocuments(["weekly-menu", "drafts.weekly-menu"])).some(Boolean);
  if (!menuExists) {
    await client.create({ _id: "drafts.weekly-menu", _type: "weeklyMenu", ...demoMenu,
      days: demoMenu.days.map((day, index) => ({ ...day, _type: "menuDay", _key: `day-${index}` })),
    });
    created++;
  } else { skipped++; }
}

if (!recipesOnly) await seedOtherContent();
for (const [index, recipe] of demoRecipes.entries()) {
  await createDraft("recipe", `recipe:${recipe.id}`, async () => ({
    title: recipe.title, description: recipe.description,
    image: await uploadImage(recipe.image, recipe.alt),
    ingredients: recipe.ingredients, preparation: recipe.preparation, order: (index + 1) * 10,
  }));
}
console.log(`Created ${created} drafts; skipped ${skipped} existing records. Nothing was published.`);
