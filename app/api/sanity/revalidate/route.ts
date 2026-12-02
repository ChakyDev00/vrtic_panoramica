import { revalidateTag } from "next/cache";
import { SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { validateWebhook } from "../../../../lib/sanity/webhook";
import { isStaticExport } from "../../../../lib/sanity/config";

export async function POST(request: Request) {
  if (isStaticExport) return Response.json({ error: "A Next.js server is required." }, { status: 501 });
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: "Webhook is not configured." }, { status: 503 });
  const body = await request.text();
  if (!await validateWebhook(body, request.headers.get(SIGNATURE_HEADER_NAME), secret)) {
    return Response.json({ error: "Invalid webhook." }, { status: 401 });
  }
  revalidateTag("sanity-content", { expire: 0 });
  return Response.json({ revalidated: true });
}
