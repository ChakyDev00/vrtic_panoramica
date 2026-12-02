export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "l5bwhvuy";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-11-01";
export const isStaticExport = process.env.NODE_ENV === "production" && process.env.DEPLOY_TARGET !== "server" && process.env.VERCEL !== "1";
export const contentSource = process.env.CONTENT_SOURCE || (isStaticExport ? "demo" : "sanity");

if (!["sanity", "demo"].includes(contentSource)) {
  throw new Error("CONTENT_SOURCE must be sanity or demo.");
}
