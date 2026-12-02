import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { encodeSignatureHeader } from "@sanity/webhook";

process.env.CONTENT_SOURCE = "sanity";
const { getGalleryContent, getNewsContent, getMenuContent, getTeamContent, getRecipesContent } = await import("../lib/sanity/content");
const { validateWebhook } = await import("../lib/sanity/webhook");
const { imageUrl } = await import("../lib/sanity/image");
const { sanityImageLoader } = await import("../lib/sanity/image-loader");
const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });
const image = { asset: { _ref: "image-0123456789abcdef-1200x800-webp" }, alt: "Fotografija aktivnosti" };

function result(value: unknown) {
  globalThis.fetch = async (url, init) => {
    const request = new URL(String(url));
    assert.equal(request.searchParams.get("perspective"), "published");
    assert.match(request.searchParams.get("query") || "", /drafts\.\*\*/);
    assert.equal(init?.headers, undefined, "public requests must not include a token");
    return Response.json({ result: value });
  };
}

test("empty CMS collections stay empty instead of restoring demo content", async () => {
  result([]);
  assert.deepEqual(await getGalleryContent(), { data: { photos: [], homePhotos: [] }, error: false });
  assert.deepEqual(await getNewsContent(), { data: [], error: false });
  assert.deepEqual(await getRecipesContent(), { data: [], error: false });
  const team = await getTeamContent();
  assert.equal(team.error, false);
  assert.equal(team.data.flatMap(group => group.members).length, 0);
  result(null);
  assert.deepEqual(await getMenuContent(), { data: null, error: false });
});

test("gallery preserves location, shared themes, dimensions and selected home order", async () => {
  result([
    { _id: "a", image, caption: "Aktivnost A", category: "Aktivnosti", locationId: "panoramica", homeOrder: 2, activityIds: ["clil", "eko-skola", "unknown"] },
    { _id: "b", image, caption: "Aktivnost B", category: "Prostor", locationId: "panoramica-junior", homeOrder: 1, dimensions: { width: 1200, height: 800 } },
    { _id: "c", image, caption: "Aktivnost C", category: "Prostor", locationId: "panoramica" },
  ]);
  const gallery = await getGalleryContent();
  assert.equal(gallery.error, false);
  assert.equal(gallery.data.photos.length, 3);
  assert.deepEqual(gallery.data.homePhotos.map(photo => photo.id), ["b", "a"]);
  assert.deepEqual(gallery.data.photos[0].activityIds, ["clil", "eko-skola"]);
  assert.equal(gallery.data.photos[1].width, 1200);
});

test("CMS article headings match table-of-contents anchors and dates stay original", async () => {
  result([{ title: "Test objava", slug: "nova-objava", publishedAt: "2020-06-03", image,
    body: [
      { _type: "block", _key: "intro", style: "normal", children: [{ _type: "span", text: "Kratak uvod." }] },
      { _type: "block", _key: "heading", style: "h2", children: [{ _type: "span", text: "Prvi koraci" }] },
    ],
  }]);
  const news = await getNewsContent();
  assert.equal(news.data[0].publishedAt, "2020-06-03");
  assert.equal(news.data[0].sections[0].id, "naslov-heading");
  assert.match(news.data[0].excerpt, /Kratak uvod/);
});

test("unavailable CMS is distinguishable from a successful empty response", async () => {
  globalThis.fetch = async () => new Response("Unavailable", { status: 503 });
  assert.equal((await getGalleryContent()).error, true);
  assert.equal((await getNewsContent()).error, true);
  assert.equal((await getMenuContent()).error, true);
  assert.equal((await getRecipesContent()).error, true);
});

test("cookbook renders all published recipes in query order with complete editable content", async () => {
  const recipe = { image, title: "Domaća proja", description: "Opis jela", ingredients: "2 jaja\n150 g sira", preparation: "Umutite sastojke.\nPecite 30 minuta." };
  const rows = Array.from({ length: 4 }, (_, index) => ({ ...recipe, _id: `recipe-${index}`, title: `Jelo ${index + 1}` }));
  result([...rows, { ...recipe, _id: "missing-image", image: undefined }, { ...recipe, _id: "missing-alt", image: { asset: image.asset } }, { ...recipe, _id: "missing-preparation", preparation: "  " }]);
  const recipes = await getRecipesContent();
  assert.equal(recipes.error, false);
  assert.deepEqual(recipes.data.map(recipe => recipe.id), rows.map(recipe => recipe._id));
  assert.equal(recipes.data[0].title, "Jelo 1");
  assert.equal(recipes.data[0].description, recipe.description);
  assert.equal(recipes.data[0].ingredients, recipe.ingredients);
  assert.equal(recipes.data[0].preparation, recipe.preparation);
  assert.equal(recipes.data[0].alt, image.alt);
  const url = new URL(recipes.data[0].image);
  assert.equal(url.searchParams.get("w"), "960");
  assert.equal(url.searchParams.get("h"), "640");
});

test("image transforms preserve focal point cropping and reject missing assets", () => {
  assert.equal(imageUrl(undefined), undefined);
  const url = imageUrl({ ...image, hotspot: { x: 0.8, y: 0.5, width: 0.1, height: 0.1 } }, 400, 600)!;
  assert.match(url, /cdn\.sanity\.io/);
  assert.match(url, /rect=/);
  assert.match(url, /auto=format/);
  const resized = new URL(sanityImageLoader({ src: url, width: 200 }));
  assert.equal(resized.searchParams.get("w"), "200");
  assert.equal(resized.searchParams.get("h"), "300");
});

test("webhook requires an authentic unmodified payload and a recognized content type", async () => {
  const secret = "a-test-only-webhook-secret";
  const body = JSON.stringify({ _type: "newsPost" });
  const signature = await encodeSignatureHeader(body, Date.now(), secret);
  assert.equal(await validateWebhook(body, signature, secret), true);
  assert.equal(await validateWebhook(body, null, secret), false);
  assert.equal(await validateWebhook(body, signature, "wrong-secret"), false);
  assert.equal(await validateWebhook(body + " ", signature, secret), false);
  assert.equal(await validateWebhook(body, "invalid", secret), false);
  const recipe = JSON.stringify({ _type: "recipe" });
  assert.equal(await validateWebhook(recipe, await encodeSignatureHeader(recipe, Date.now(), secret), secret), true);
  const unknown = JSON.stringify({ _type: "other" });
  assert.equal(await validateWebhook(unknown, await encodeSignatureHeader(unknown, Date.now(), secret), secret), false);
});
