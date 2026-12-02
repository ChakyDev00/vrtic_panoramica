import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2026-11-01" }).withConfig({ useCdn: false, perspective: "raw" });
const types = ["galleryPhoto", "newsPost", "teamMember", "weeklyMenu", "recipe"];
const result = await client.fetch(`{
  "drafts": count(*[_type in $types && _id in path("drafts.**")]),
  "published": count(*[_type in $types && !(_id in path("drafts.**"))]),
  "temporaryRecords": count(*[_type in $types && sourceKey match "verification:*"])
}`, { types });
console.log(JSON.stringify(result));
