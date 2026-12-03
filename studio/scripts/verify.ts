import { getCliClient } from "sanity/cli";
import { encodeSignatureHeader } from "@sanity/webhook";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { resolve } from "node:path";
import assert from "node:assert/strict";

// Requires build:server. Temporary published technical records exercise real
// runtime routing; only IDs returned by this test are deleted in finally.
const client = getCliClient({ apiVersion: "2026-11-01" }).withConfig({ useCdn: false, perspective: "raw" });
assert.equal(client.config().projectId, "l5bwhvuy");
assert.equal(client.config().dataset, "production");
const base = "http://127.0.0.1:3312";
const secret = randomBytes(32).toString("hex");
const suffix = randomBytes(6).toString("hex");
const slug = `tehnicka-provera-${suffix}`;
const ids: string[] = [];
const env: NodeJS.ProcessEnv = { ...process.env, DEPLOY_TARGET: "server", CONTENT_SOURCE: "sanity", SANITY_REVALIDATE_SECRET: secret };
delete env.SANITY_AUTH_TOKEN;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--port", "3312", "--hostname", "127.0.0.1"], {
  cwd: resolve(import.meta.dirname, "../.."), env, stdio: ["ignore", "pipe", "pipe"],
});
let logs = "";
server.stdout.on("data", chunk => { logs += String(chunk); });
server.stderr.on("data", chunk => { logs += String(chunk); });

async function invalidate(type: string) {
  // Allow Content Lake propagation before expiring the Next.js cache.
  await new Promise(resolve => setTimeout(resolve, 3000));
  const body = JSON.stringify({ _type: type });
  const signature = await encodeSignatureHeader(body, Date.now(), secret);
  const response = await fetch(`${base}/api/sanity/revalidate/`, {
    method: "POST", headers: { "Content-Type": "application/json", "sanity-webhook-signature": signature }, body,
  });
  assert.equal(response.status, 200, `Webhook: ${await response.text()}`);
}

try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) throw new Error(`Test server failed: ${logs}`);
    try { if ((await fetch(base)).ok) { ready = true; break; } } catch { /* starting */ }
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  assert.ok(ready, "Test server did not start.");
  const unsigned = await fetch(`${base}/api/sanity/revalidate/`, { method: "POST", body: "{}" });
  assert.equal(unsigned.status, 401);
  const asset = await client.fetch<string>(`*[_type == "sanity.imageAsset"][0]._id`);
  assert.ok(asset, "Run studio:seed to upload initial assets first.");
  const image = { _type: "contentImage", asset: { _type: "reference", _ref: asset }, alt: "Fotografija za tehničku proveru integracije" };
  const post = await client.create({ _type: "newsPost", sourceKey: `verification:${suffix}`, title: "Privremena tehnička provera CMS-a",
    slug: { _type: "slug", current: slug }, publishedAt: "2026-11-28", category: "Iz vrtića", image, excerpt: "Zapis za automatsku tehničku proveru.",
    body: [{ _type: "block", _key: "test-heading", style: "h2", markDefs: [], children: [{ _type: "span", _key: "text", text: "Provera nove CMS adrese", marks: [] }] }],
  });
  ids.push(post._id);
  const photo = await client.create({ _type: "galleryPhoto", sourceKey: `verification:${suffix}`, image, caption: "Tehnička provera fotografije", category: "Aktivnosti", locationId: "panoramica", activityIds: ["clil", "eko-skola"], order: 99999 });
  ids.push(photo._id);
  await invalidate("newsPost");
  const response = await fetch(`${base}/zivot-u-vrticu/aktuelnosti/${slug}/`);
  assert.equal(response.status, 200);
  let html = await response.text();
  assert.match(html, /Provera nove CMS adrese/);
  assert.match(html, /id="naslov-test-heading"/);
  assert.match(html, /srcset=/i);
  assert.match(html, /cdn\.sanity\.io/);
  console.log("New article URL, rich text, heading anchors and responsive image: OK");
  const gallery = await (await fetch(`${base}/zivot-u-vrticu/galerija/`)).text();
  assert.ok(gallery.includes(photo._id));
  const clil = await (await fetch(`${base}/vise-od-vrtica/clil/`)).text();
  const eco = await (await fetch(`${base}/vise-od-vrtica/eko-skola/`)).text();
  assert.ok(clil.includes(photo._id) && eco.includes(photo._id));
  console.log("Shared gallery, location and both activity pages: OK");
  await client.patch(post._id).set({ title: "Ažurirana tehnička provera CMS-a" }).commit();
  await invalidate("newsPost");
  html = await (await fetch(`${base}/zivot-u-vrticu/aktuelnosti/${slug}/`)).text();
  assert.match(html, /Ažurirana tehnička provera CMS-a/);
  console.log("Signed webhook and published update: OK");
} finally {
  try {
    if (ids.length) {
      let transaction = client.transaction();
      for (const id of ids) transaction = transaction.delete(id);
      await transaction.commit();
      console.log(`Removed ${ids.length} temporary verification records.`);
      if (server.exitCode === null) {
        await invalidate("newsPost");
        const removed = await fetch(`${base}/zivot-u-vrticu/aktuelnosti/${slug}/`);
        assert.equal(removed.status, 404, "Deleted articles must return HTTP 404.");
        console.log("Deleted article returns HTTP 404: OK");
      }
    }
  } finally { server.kill(); }
}
