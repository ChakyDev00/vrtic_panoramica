import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";
import { HomeIcon } from "@sanity/icons/Home";
import { CalendarIcon } from "@sanity/icons/Calendar";
import { StudioLayout, StudioNavbar } from "./branding/StudioBrand";
import { panoramicaTheme } from "./branding/theme";
import { StudioHome } from "./components/StudioHome";

export default defineConfig({
  name: "panoramica",
  title: "Vrtić Panoramica",
  projectId: "l5bwhvuy",
  dataset: "production",
  // Use the editor's own session token consistently for API and live connections.
  // Cookie authentication can fail when the browser blocks cross-site cookies.
  auth: { loginMethod: "token" },
  theme: panoramicaTheme,
  studio: { components: { layout: StudioLayout, navbar: StudioNavbar } },
  tools: (tools) => [{ name: "pocetna", title: "Početna", icon: HomeIcon, component: StudioHome }, ...tools],
  plugins: [structureTool({
    title: "Sadržaj",
    structure: (S) => S.list().title("Sadržaj sajta").items([
      S.documentTypeListItem("galleryPhoto").title("Fotografije")
        .child(S.documentTypeList("galleryPhoto").title("Fotografije").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.documentTypeListItem("newsPost").title("Novosti i priče")
        .child(S.documentTypeList("newsPost").title("Novosti i priče").defaultOrdering([{ field: "publishedAt", direction: "desc" }])),
      S.documentTypeListItem("teamMember").title("Naš tim")
        .child(S.documentTypeList("teamMember").title("Naš tim").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.listItem().title("Nedeljni jelovnik").id("weekly-menu").icon(CalendarIcon)
        .child(S.document().schemaType("weeklyMenu").documentId("weekly-menu").title("Nedeljni jelovnik")),
      S.documentTypeListItem("recipe").title("Panoramica kuvar")
        .child(S.documentTypeList("recipe").title("Panoramica kuvar").defaultOrdering([{ field: "order", direction: "asc" }, { field: "title", direction: "asc" }])),
    ]),
  })],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter((template) => template.schemaType !== "weeklyMenu"),
  },
  document: {
    actions: (actions, context) => context.schemaType === "weeklyMenu"
      ? actions.filter((action) => action.action !== "duplicate") : actions,
  },
});
