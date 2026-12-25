import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

// Run after building the exact deployed source: node scripts/verify-deployment.mjs URL
const origin = new URL(process.argv[2]);
assert.equal(origin.protocol, "https:");
assert.equal(origin.pathname, "/");
assert.ok(
  !origin.username && !origin.password && !origin.search && !origin.hash,
);
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const worker = await readFile("dist/sw.js", "utf8");
const assets = JSON.parse(worker.match(/^const ASSETS=(.+);$/m)[1]);
const responses = await Promise.all(
  Object.entries(assets).map(async ([path, hash]) => {
    const response = await fetch(new URL(path, origin), {
      redirect: "manual",
      signal: AbortSignal.timeout(30_000),
    });
    assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
    const body = Buffer.from(await response.arrayBuffer());
    assert.equal(
      digest(body),
      hash,
      `${path}: deployed bytes differ from the tested release`,
    );
    assert.equal(
      response.headers.get("x-content-type-options"),
      "nosniff",
      path,
    );
    if (path.startsWith("./assets/"))
      assert.match(response.headers.get("cache-control"), /immutable/, path);
    if (["./", "./index.html", "./manifest.webmanifest"].includes(path))
      assert.match(
        response.headers.get("cache-control"),
        /max-age=0|no-cache/,
        path,
      );
    return {
      path,
      bytes: body.length,
      type: response.headers.get("content-type"),
    };
  }),
);
const sw = await fetch(new URL("sw.js", origin), {
  redirect: "manual",
  signal: AbortSignal.timeout(30_000),
});
assert.equal(sw.status, 200);
assert.equal(
  await sw.text(),
  worker,
  "Deployed worker differs from the tested build",
);
assert.match(sw.headers.get("content-type"), /javascript/);
assert.match(sw.headers.get("cache-control"), /max-age=0|no-cache/);
assert.equal(sw.headers.get("service-worker-allowed"), "/");
const page = await fetch(origin, {
  redirect: "manual",
  signal: AbortSignal.timeout(30_000),
});
assert.equal(page.status, 200);
const policy = page.headers.get("content-security-policy");
assert.match(policy, /script-src 'self'/);
assert.match(
  policy,
  /media-src 'self' https:\/\/everyayah\.com https:\/\/cdn\.islamic\.network https:\/\/cdn\.mp3quran\.net https:\/\/cdn\.aladhan\.com(?:;|$)/,
);
assert.match(
  policy,
  /connect-src 'self' https:\/\/photon\.komoot\.io https:\/\/hqfvevcnnemochtpsamu\.supabase\.co https:\/\/api\.aladhan\.com;/,
);
assert.match(policy, /worker-src 'self'/);
assert.match(policy, /frame-ancestors 'none'/);
assert.ok(!policy.includes("unsafe-eval"));
for (const capability of [
  "geolocation",
  "accelerometer",
  "gyroscope",
  "magnetometer",
])
  assert.ok(
    page.headers.get("permissions-policy").includes(`${capability}=(self)`),
  );
for (const path of [
  "assets/release-missing.js",
  "content/release-missing.json",
  "src/main.ts",
]) {
  const response = await fetch(new URL(path, origin), {
    redirect: "manual",
    signal: AbortSignal.timeout(30_000),
  });
  assert.equal(
    response.status,
    404,
    `${path}: missing files must never use an HTML fallback`,
  );
}
console.log(
  JSON.stringify(
    {
      origin: origin.origin,
      assetCount: responses.length,
      assets: responses,
      worker: "byte-identical",
      headers: "verified",
      missingAssets: "404",
    },
    null,
    2,
  ),
);
