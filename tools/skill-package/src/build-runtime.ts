import { cp } from "node:fs/promises";
import { build } from "esbuild";

await cp("node_modules/@resvg/resvg-wasm/index_bg.wasm", "skill/assets/render/resvg.wasm");
await cp("project-version.json", "skill/project-version.json");
await build({
  entryPoints: ["tools/copilot/src/context-cli.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  outfile: "skill/scripts/context-runtime.mjs",
  banner: {
    js: "import { createRequire } from \"node:module\"; const require = createRequire(import.meta.url);"
  },
  logLevel: "info"
});
