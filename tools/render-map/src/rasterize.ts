import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { initWasm, Resvg } from "@resvg/resvg-wasm";

let ready: Promise<Uint8Array> | undefined;

async function rendererAsset(name: string): Promise<Buffer> {
  const candidates = [
    new URL(`../assets/render/${name}`, import.meta.url),
    new URL(`../../../skill/assets/render/${name}`, import.meta.url),
    new URL(`../../../../skill/assets/render/${name}`, import.meta.url),
  ];
  for (const candidate of candidates) {
    try {
      return await readFile(fileURLToPath(candidate));
    } catch {
      /* Try the next packaged/source layout. */
    }
  }
  throw new Error(
    `Missing bundled renderer asset: ${name}. Reinstall the complete Skill directory.`,
  );
}

async function initialize(): Promise<Uint8Array> {
  const [wasm, font] = await Promise.all([
    rendererAsset("resvg.wasm"),
    rendererAsset("NotoSansCJKsc-Regular.otf"),
  ]);
  await initWasm(wasm);
  return font;
}

export async function rasterizeSvg(
  svg: string,
): Promise<{ png: Buffer; width: number; height: number }> {
  ready ??= initialize();
  const font = await ready;
  const renderer = new Resvg(svg, {
    font: {
      fontBuffers: [font],
      defaultFontFamily: "Noto Sans CJK SC",
      sansSerifFamily: "Noto Sans CJK SC",
    },
    fitTo: { mode: "original" },
  });
  try {
    const result = renderer.render();
    try {
      return {
        png: Buffer.from(result.asPng()),
        width: result.width,
        height: result.height,
      };
    } finally {
      result.free();
    }
  } finally {
    renderer.free();
  }
}
