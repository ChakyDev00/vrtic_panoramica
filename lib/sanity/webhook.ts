import { isValidSignature } from "@sanity/webhook";

const types = new Set(["galleryPhoto", "newsPost", "teamMember", "weeklyMenu", "recipe"]);

export async function validateWebhook(body: string, signature: string | null, secret: string) {
  if (!signature || body.length > 32768 || !await isValidSignature(body, signature, secret)) return false;
  try {
    const payload = JSON.parse(body) as { _type?: unknown };
    return typeof payload._type === "string" && types.has(payload._type);
  } catch { return false; }
}
