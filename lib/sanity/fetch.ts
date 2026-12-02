import "server-only";
import { apiVersion, dataset, isStaticExport, projectId } from "./config";

export async function fetchPublished<T>(query: string): Promise<T> {
  const url = new URL(`https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}`);
  url.searchParams.set("query", query);
  url.searchParams.set("perspective", "published");
  // The API (rather than its CDN) avoids caching stale responses a second time.
  // Next retains successful cached responses and refreshes them on demand.
  let response: Response | undefined;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      response = await fetch(url, {
        cache: "force-cache",
        ...(isStaticExport ? {} : { next: { revalidate: 60, tags: ["sanity-content"] } }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status < 500 || attempt === 2) break;
    } catch (error) {
      if (attempt === 2) throw error;
    }
    await new Promise(resolve => setTimeout(resolve, 250 * (attempt + 1)));
  }
  if (!response) throw new Error("Sanity is unavailable.");
  if (!response.ok) throw new Error(`Sanity request failed (${response.status}).`);
  const payload = await response.json() as { result?: T; error?: unknown };
  if (payload.error || payload.result === undefined) throw new Error("Invalid Sanity response.");
  return payload.result;
}
