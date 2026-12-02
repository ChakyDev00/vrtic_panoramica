import "server-only";
import { cache } from "react";
import { galleryPhotos, homeGalleryPhotos, galleryCategories, type GalleryPhoto } from "../../app/data/gallery";
import { newsPosts, type ArticleBlock, type NewsPost } from "../../app/data/news";
import { teamGroups, type TeamGroup } from "../../app/data/team";
import { demoMenu, type WeeklyMenu } from "../../app/data/menu";
import { demoRecipes, type Recipe } from "../../app/data/recipes";
import { contentSource } from "./config";
import { fetchPublished } from "./fetch";
import { imageUrl, type SanityImage } from "./image";
import { galleryQuery, newsQuery, teamQuery, menuQuery, recipesQuery } from "./queries";

export type ContentResult<T> = { data: T; error: boolean };
type GalleryContent = { photos: GalleryPhoto[]; homePhotos: GalleryPhoto[] };
type RawPhoto = {
  _id: string; image: SanityImage; caption: string; category: GalleryPhoto["category"];
  locationId: GalleryPhoto["locationId"]; activityIds?: string[]; activityDescription?: string;
  homeOrder?: number; dimensions?: { width: number; height: number };
};
type RawPost = {
  title: string; slug: string; publishedAt: string; category?: string; excerpt?: string;
  image: SanityImage; body?: ArticleBlock[];
};
type RawMember = { name: string; title: string; description: string; profession: string; image: SanityImage };
type RawRecipe = Omit<Recipe, "id" | "image" | "alt"> & { _id: string; image?: SanityImage };

function failed<T>(name: string, data: T, error: unknown): ContentResult<T> {
  // Do not log document bodies, credentials or API response payloads.
  console.error(`Could not load Sanity ${name}.`, error instanceof Error ? error.message : "Unknown error");
  return { data, error: true };
}

export const getGalleryContent = cache(async (): Promise<ContentResult<GalleryContent>> => {
  if (contentSource === "demo") return { data: { photos: galleryPhotos, homePhotos: homeGalleryPhotos }, error: false };
  try {
    const rows = await fetchPublished<RawPhoto[]>(galleryQuery);
    const mapped = rows.flatMap(row => {
      const src = imageUrl(row.image, 1400);
      if (!src || !row.image.alt || !row.caption || !galleryCategories.includes(row.category) || !["panoramica", "panoramica-junior"].includes(row.locationId)) return [];
      const photo: GalleryPhoto = {
        id: row._id, src, alt: row.image.alt, caption: row.caption, category: row.category,
        locationId: row.locationId, activityDescription: row.activityDescription,
        activityIds: (row.activityIds || []).filter((id): id is "clil" | "eko-skola" => id === "clil" || id === "eko-skola"),
        width: row.dimensions?.width, height: row.dimensions?.height,
        imagePosition: row.image.hotspot ? `${row.image.hotspot.x * 100}% ${row.image.hotspot.y * 100}%` : undefined,
      };
      return [{ photo, homeOrder: row.homeOrder }];
    });
    return { data: {
      photos: mapped.map(row => row.photo),
      homePhotos: mapped.filter(row => typeof row.homeOrder === "number" && row.homeOrder >= 1 && row.homeOrder <= 8)
        .sort((a, b) => a.homeOrder! - b.homeOrder!).slice(0, 8).map(row => row.photo),
    }, error: false };
  } catch (error) { return failed("gallery", { photos: [], homePhotos: [] }, error); }
});

export const getNewsContent = cache(async (): Promise<ContentResult<NewsPost[]>> => {
  if (contentSource === "demo") return { data: newsPosts, error: false };
  try {
    const rows = await fetchPublished<RawPost[]>(newsQuery);
    const posts = rows.flatMap(row => {
      const image = imageUrl(row.image, 1400, 900);
      if (!image || !row.image.alt || !row.title || !row.slug || !/^\d{4}-\d{2}-\d{2}$/.test(row.publishedAt || "") || Number.isNaN(Date.parse(row.publishedAt))) return [];
      const body = row.body || [];
      const blocks = body.filter(block => "children" in block);
      const plainText = blocks.flatMap(block => block.children.map(child => child.text)).join(" ");
      const post: NewsPost = {
        slug: row.slug, title: row.title, category: row.category || "Iz vrtića", publishedAt: row.publishedAt,
        image, imageAlt: row.image.alt, imageCaption: row.image.caption,
        excerpt: row.excerpt || plainText.slice(0, 200), body,
        sections: blocks.filter(block => block.style === "h2" || block.style === "h3").map(block => ({
          id: `naslov-${block._key}`, heading: block.children.map(child => child.text).join(""), paragraphs: [],
        })),
      };
      return [post];
    });
    return { data: posts, error: false };
  } catch (error) { return failed("news", [], error); }
});

export const getTeamContent = cache(async (): Promise<ContentResult<TeamGroup[]>> => {
  if (contentSource === "demo") return { data: teamGroups, error: false };
  const emptyGroups = teamGroups.map(group => ({ ...group, members: [] }));
  try {
    const rows = await fetchPublished<RawMember[]>(teamQuery);
    const groups = emptyGroups.map(group => ({ ...group, members: rows.flatMap(member => {
      if (member.profession !== group.id) return [];
      const photo = imageUrl(member.image, 500, 650);
      if (!photo || !member.name || !member.title) return [];
      return [{ name: member.name, title: member.title, text: member.description || "", photo, photoAlt: member.image.alt, photoPosition: "center" }];
    }) }));
    return { data: groups, error: false };
  } catch (error) { return failed("team", emptyGroups, error); }
});

export const getMenuContent = cache(async (): Promise<ContentResult<WeeklyMenu | null>> => {
  if (contentSource === "demo") return { data: demoMenu, error: false };
  try {
    const menu = await fetchPublished<WeeklyMenu | null>(menuQuery);
    if (!menu) return { data: null, error: false };
    const weekdays = ["Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak"];
    const days = (menu.days || []).filter(day => weekdays.includes(day.day)).sort((a, b) => weekdays.indexOf(a.day) - weekdays.indexOf(b.day));
    return { data: { ...menu, days }, error: false };
  } catch (error) { return failed("menu", null, error); }
});

export const getRecipesContent = cache(async (): Promise<ContentResult<Recipe[]>> => {
  if (contentSource === "demo") return { data: demoRecipes, error: false };
  try {
    const rows = await fetchPublished<RawRecipe[]>(recipesQuery);
    const recipes = rows.flatMap(row => {
      const image = imageUrl(row.image, 960, 640);
      const alt = row.image?.alt;
      if (!image || !alt?.trim() || !row._id || !row.title?.trim() || !row.description?.trim() || !row.ingredients?.trim() || !row.preparation?.trim()) return [];
      return [{ id: row._id, title: row.title, description: row.description, image, alt, ingredients: row.ingredients, preparation: row.preparation }];
    });
    return { data: recipes, error: false };
  } catch (error) { return failed("recipes", [], error); }
});
