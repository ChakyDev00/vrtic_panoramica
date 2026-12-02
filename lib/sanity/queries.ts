// Explicit published perspective is also set on the API request. Exclude drafts
// defensively so the same queries are safe in the Studio's query tooling.
export const galleryQuery = `*[_type == "galleryPhoto" && !(_id in path("drafts.**")) && defined(image.asset)] | order(order asc, _createdAt asc) {
  _id, image, caption, category, locationId, activityIds, activityDescription,
  homeOrder, "dimensions": image.asset->metadata.dimensions
}`;

export const newsQuery = `*[_type == "newsPost" && !(_id in path("drafts.**")) && defined(slug.current)] | order(publishedAt desc, _createdAt desc) {
  _id, title, "slug": slug.current, publishedAt, category, excerpt, image, body
}`;

export const teamQuery = `*[_type == "teamMember" && !(_id in path("drafts.**"))] | order(order asc, name asc) {
  _id, name, title, profession, description, image
}`;

export const menuQuery = `*[_type == "weeklyMenu" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] {
  title, validFrom, validTo, note, days
}`;

export const recipesQuery = `*[_type == "recipe" && !(_id in path("drafts.**")) && defined(image.asset)] | order(order asc, title asc, _createdAt asc) {
  _id, title, description, image, ingredients, preparation
}`;
