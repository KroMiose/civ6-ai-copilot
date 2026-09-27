import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  mapCells,
  paginateCells,
  mapPlayers,
} from "../tools/render-map/src/map-data.js";
import { buildMapViews } from "../tools/copilot/src/map-view.js";
import { rasterizeSvg } from "../tools/render-map/src/rasterize.js";
import { resolveMapIcons } from "../tools/render-map/src/icons.js";
import { validateSnapshotObject } from "../tools/snapshot/src/validate.js";

async function fixture() {
  return JSON.parse(
    await readFile(
      "tests/fixtures/minimal-player-visible.snapshot.json",
      "utf8",
    ),
  );
}
function observation(s: any) {
  const facts = {
    ...s.visibleMap.tiles[0],
    visibleNow: true,
    visibility: "visible-now",
    revealed: true,
  };
  delete facts.unitIds;
  s.extensions = {
    mapKnowledge: {
      sessionId: s.session.sessionId,
      localPlayerId: s.localPlayer.localPlayerId,
      width: 40,
      height: 30,
      wrapX: true,
      wrapY: false,
      tiles: [
        {
          x: facts.x,
          y: facts.y,
          fieldStatus: {},
          lastObserved: {
            observedTurn: s.session.gameTurn - 1,
            observedAt: s.exportedAt,
            facts,
            fieldStatus: {},
          },
        },
      ],
    },
  };
  s.visibleMap.tiles = [
    {
      x: facts.x,
      y: facts.y,
      source: "fixture",
      confidence: "confirmed",
      visibility: "revealed",
      revealed: true,
      visibleNow: false,
    },
  ];
  s.visibleMap.truncated = false;
  return s.extensions.mapKnowledge.tiles[0].lastObserved;
}
test("historical fog is scoped, validated, and distinct from unexplored and missing", async () => {
  const s = await fixture(),
    old = observation(s);
  assert.equal((await validateSnapshotObject(s)).ok, true);
  let cells = mapCells(s, { x: 12, y: 18 }, 1);
  assert.equal(
    cells.find((c) => c.x === 12 && c.y === 18)?.visibility,
    "remembered",
  );
  assert.ok(cells.some((c) => c.visibility === "unexplored"));
  s.visibleMap.truncated = true;
  assert.ok(
    mapCells(s, { x: 12, y: 18 }, 1).some((c) => c.visibility === "missing"),
  );
  old.facts.unitIds = ["stale-unit"];
  assert.equal((await validateSnapshotObject(s)).ok, false);
  delete old.facts.unitIds;
  old.observedTurn = s.session.gameTurn + 1;
  assert.equal((await validateSnapshotObject(s)).ok, false);
  old.observedTurn = s.session.gameTurn - 1;
  s.extensions.mapKnowledge.sessionId = "another-load";
  assert.equal((await validateSnapshotObject(s)).ok, false);
  assert.equal(
    mapCells(s, { x: 12, y: 18 }, 1).find((c) => c.x === 12 && c.y === 18)
      ?.visibility,
    "fog",
  );
});
test("wrapped coordinates and aligned pagination retain each tile once", async () => {
  const s = await fixture();
  observation(s);
  const cells = mapCells(s, { x: 0, y: 15 }, 8),
    pages = paginateCells(cells);
  assert.equal(cells.length, 217);
  assert.ok(cells.some((c) => c.x === 39 && c.displayX === -1));
  assert.equal(pages.flat().length, cells.length);
  assert.equal(
    new Set(pages.flat().map((c) => `${c.x},${c.y}`)).size,
    cells.length,
  );
  assert.ok(pages.every((p) => p.length <= 49));
  s.units.push({ ...s.units[1], ownerPlayerId: 63 });
  assert.equal(mapPlayers(s).get(63)?.kind, "unknown");
});
test("PNG is the exact SVG rasterization and sidecar preserves stacked units and zero/unknown", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "copilot-atlas-"));
  try {
    const s = await fixture();
    s.units[0].x = 12;
    s.units[0].y = 18;
    for (let i = 0; i < 4; i++)
      s.units.push({ ...s.units[0], id: `stack-${i}` });
    s.visibleMap.tiles[0].yields = { YIELD_FOOD: 0 };
    const r = await buildMapViews(s, ["local:city:Capital:3"], root, {
      network: false,
      cacheDir: root,
    });
    assert.equal(r.views.length, 2);
    assert.deepEqual(r.views[0]!.places.tiles, r.views[1]!.places.tiles);
    const v = r.views[1]!,
      data = JSON.parse(await readFile(v.dataPath, "utf8"));
    assert.equal(
      data.units.filter((u: any) => u.x === 12 && u.y === 18).length,
      5,
    );
    assert.equal(
      data.cells.find((c: any) => c.x === 12 && c.y === 18).facts.yields
        .YIELD_FOOD,
      0,
    );
    assert.equal(
      data.cells.find((c: any) => c.x === 12 && c.y === 18).facts.yields
        .YIELD_GOLD,
      undefined,
    );
    const svg = await readFile(v.image.svgPath, "utf8"),
      png = await readFile(v.image.path);
    assert.deepEqual((await rasterizeSvg(svg)).png, png);
    assert.equal(
      createHash("sha256").update(png).digest("hex"),
      v.image.sha256,
    );
    assert.match(svg, /visual-legend/);
    assert.match(svg, /\+2/);
    assert.doesNotMatch(svg, /面向AI|观察版|设计方案/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
test("icon cache verifies MIME and hashes, with deterministic offline fallback", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "copilot-icons-"));
  try {
    const png = (
      await rasterizeSvg(
        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="red"/></svg>',
      )
    ).png;
    await writeFile(path.join(dir, "YIELD_FOOD.png"), png);
    await writeFile(
      path.join(dir, "YIELD_FOOD.json"),
      JSON.stringify({
        source: "fixture",
        sha256: createHash("sha256").update(png).digest("hex"),
      }),
    );
    let icons = await resolveMapIcons(["YIELD_FOOD", "YIELD_GOLD"], {
      network: false,
      cacheDir: dir,
    });
    assert.match(icons.get("YIELD_FOOD")!.uri!, /^data:image\/png/);
    assert.equal(icons.get("YIELD_GOLD")!.uri, undefined);
    await writeFile(path.join(dir, "YIELD_FOOD.png"), "not PNG");
    icons = await resolveMapIcons(["YIELD_FOOD"], {
      network: false,
      cacheDir: dir,
    });
    assert.equal(icons.get("YIELD_FOOD")!.uri, undefined);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
