import { readFileSync, readdirSync } from "node:fs";
import { resolve, relative, dirname, join } from "node:path";
import { gzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";
import { parseAst } from "vite";

/** Count the entry's complete static import graph; dynamic imports remain optional. */
export function measureBuild(directory: string) {
  const root = resolve(directory);
  const html = readFileSync(join(root, "index.html"), "utf8");
  const pending: string[] = [];
  const asset = (ref: string, from = "index.html") => {
    if (/^(?:[a-z]+:|\/\/)/i.test(ref)) throw Error("External build import");
    const path = ref.startsWith("/")
      ? resolve(root, "." + ref)
      : resolve(root, dirname(from), ref);
    if (relative(root, path).startsWith(".."))
      throw Error("Build import escapes outside directory");
    return relative(root, path).replaceAll("\\", "/");
  };
  for (const tag of html.matchAll(/<(script|link)\b[^>]*>/gi)) {
    const attrs = Object.fromEntries(
      [...tag[0].matchAll(/([\w-]+)=["']([^"']*)["']/g)].map((m) => [
        m[1],
        m[2],
      ]),
    );
    if (
      (tag[1].toLowerCase() === "script" &&
        attrs.type === "module" &&
        attrs.src) ||
      (attrs.rel === "modulepreload" && attrs.href)
    )
      pending.push(asset(attrs.src ?? attrs.href));
  }
  if (!pending.length) throw Error("No module entry in build");
  const initial = new Set<string>();
  while (pending.length) {
    const path = pending.pop()!;
    if (initial.has(path)) continue;
    initial.add(path);
    const code = readFileSync(join(root, path), "utf8"),
      source = parseAst(code);
    for (const statement of source.body) {
      if (
        (statement.type === "ImportDeclaration" ||
          statement.type === "ExportNamedDeclaration" ||
          statement.type === "ExportAllDeclaration") &&
        statement.source &&
        typeof statement.source.value === "string"
      )
        pending.push(asset(statement.source.value, path));
    }
  }
  const stat = (paths: string[]) => {
    const assets = paths.sort().map((path) => {
      const bytes = readFileSync(join(root, path));
      return {
        path,
        bytes: bytes.byteLength,
        gzipBytes: gzipSync(bytes, { level: 9 }).byteLength,
      };
    });
    return {
      bytes: assets.reduce((n, a) => n + a.bytes, 0),
      gzipBytes: assets.reduce((n, a) => n + a.gzipBytes, 0),
      assets,
    };
  };
  return {
    gzipLevel: 9,
    initial: stat([...initial]),
    totalJavaScript: stat(
      readdirSync(root, { recursive: true }).filter(
        (p) => typeof p === "string" && p.endsWith(".js") && p !== "sw.js",
      ) as string[],
    ),
  };
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const result = measureBuild(process.argv[2] ?? "dist");
  console.log(JSON.stringify(result, null, 2));
  if (process.argv.includes("--budget") && result.initial.bytes > 558319)
    process.exitCode = 1;
}
