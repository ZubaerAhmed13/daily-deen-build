import { offlineWorkerSource } from "./src/offline/worker-source.ts";
import { reminderWorkerSource } from "./src/reminders/worker-source.ts";
import { defaultClientConditions, defineConfig } from "vite";
import type { Plugin } from "vite";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
const publicAssets = [
  "theme.js",
  "icon.svg",
  "app-qr.svg",
  "icon-192.png",
  "icon-512.png",
  "maskable-512.png",
  "manifest.webmanifest",
  "example-timetable.json",
  "places/cities.json",
  "places/NOTICE.txt",
  "content/quran.json",
  "content/audio-timings.json",
  // Topics only. The texts are kept by the Hadith library itself, so the
  // offline install stays small (see src/hadith/data.ts).
  "content/hadith/topics.json",
  "content/tafsir/index.json",
  "content/en-rowwad.json",
  "content/bn-quran.bin",
  "content/sources.json",
  "content/NOTICES.txt",
  "content/OFL.txt",
  "content/AmiriQuran.ttf",
  "content/NotoSansBengali.ttf",
  "content/BENGALI-OFL.txt",
  ...readdirSync(new URL("./public/days/", import.meta.url))
    .sort()
    .map((name) => "days/" + name),
];
const digest = (content: string | Uint8Array) =>
  createHash("sha256").update(content).digest("hex");
function offlineShell(): Plugin {
  return {
    name: "islamic-offline-shell",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        // Run after Vite emits the transformed HTML, so its exact script and CSS
        // references are covered by the same release manifest as their bodies.
        if (!bundle["index.html"])
          throw Error("Offline build requires final index.html");
        const assets: Record<string, string> = {};
        for (const [name, item] of Object.entries(bundle).sort())
          assets["./" + name] = digest(
            item.type === "chunk" ? item.code : item.source,
          );
        for (const name of publicAssets)
          assets["./" + name] = digest(
            readFileSync(new URL(`./public/${name}`, import.meta.url)),
          );
        assets["./"] = assets["./index.html"];
        const version =
          "0.13.0-" +
          digest(
            JSON.stringify(assets) +
              reminderWorkerSource +
              offlineWorkerSource.toString() +
              readFileSync(
                new URL("./vite.config.ts", import.meta.url),
                "utf8",
              ),
          ).slice(0, 12);
        const source =
          reminderWorkerSource + offlineWorkerSource(assets, version);
        this.emitFile({ type: "asset", fileName: "sw.js", source });
      },
    },
  };
}
export default defineConfig({
  base: "./",
  plugins: [offlineShell()],
  // The photo reader's engine comes from public/ocr/ on first use; without
  // this it would also be copied into the offline install.
  resolve: {
    conditions: ["onnxruntime-web-use-extern-wasm", ...defaultClientConditions],
  },
  worker: { format: "es" },
  // Known from the start, so the development page never reloads for it.
  optimizeDeps: { include: ["onnxruntime-web/wasm"] },
});
