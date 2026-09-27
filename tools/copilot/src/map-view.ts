import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { renderAtlasSvg } from "../../render-map/src/atlas.js";
import {
  mapCells,
  mapPlayers,
  paginateCells,
  coordinateKey,
  moduleCurrent,
  records,
} from "../../render-map/src/map-data.js";
import {
  resolveMapIcons,
  type IconOptions,
} from "../../render-map/src/icons.js";
import { rasterizeSvg } from "../../render-map/src/rasterize.js";
export { hexDistance } from "../../render-map/src/map-data.js";

export const MAX_MAP_RADIUS = 20;
export const DEFAULT_MAP_RADIUS = { region: 8, local: 5 } as const;
export type MapLevel = "world" | "region" | "local";
export type FocusKind = "city" | "unit" | "coord" | "selection";
export interface ParsedMapSpec {
  level: MapLevel;
  focus?: { kind: FocusKind; value: string };
  radius?: number;
  mark?: { kind: FocusKind; value: string };
}
interface ResolvedFocus {
  kind: FocusKind;
  name?: string;
  id?: string;
  x: number;
  y: number;
}
export interface MapView {
  level: MapLevel;
  layer: "overview" | "yields" | "operations";
  radius?: number;
  focus?: ResolvedFocus;
  page: number;
  pageCount: number;
  identity: {
    exportId: string;
    sessionId: string;
    gameTurn: number;
    localPlayerId: number;
  };
  image: {
    path: string;
    svgPath: string;
    tiles: number;
    missingTiles: number;
    width: number;
    height: number;
    sha256: string;
  };
  dataPath: string;
  places: Record<string, unknown>;
}
export function parseMapSpec(spec: string): ParsedMapSpec | { error: string } {
  const parts = spec
    .split(":")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  const level = parts[0];
  if (level !== "world" && level !== "region" && level !== "local")
    return { error: `未知地图层级 ${spec}` };
  if (level === "world") {
    if (parts.length === 1) return { level };
    const marked = parts[1] === "mark";
    const kind = marked ? parts[2] : parts[1];
    if (!isFocusKind(kind)) return { error: `world 标记无法解析：${spec}` };
    return {
      level,
      mark: { kind, value: parts.slice(marked ? 3 : 2).join(":") },
    };
  }
  if (parts.length === 1) return { level };
  const kind = parts[1];
  if (!isFocusKind(kind)) return { error: `地图焦点无法解析：${spec}` };
  let rest = parts.slice(2);
  let radius: number | undefined;
  const last = rest[rest.length - 1];
  if (
    last &&
    /^\d+$/.test(last) &&
    !(
      kind === "coord" &&
      rest.length === 1 &&
      last.includes(",") === false &&
      rest.length < 2
    )
  ) {
    const radiusToken = kind !== "coord" || rest.length >= 2;
    if (radiusToken && (kind !== "coord" || !last.includes(","))) {
      radius = Number(last);
      rest = rest.slice(0, -1);
    }
  }
  return { level, focus: { kind, value: rest.join(":") }, radius };
}

export async function buildMapViews(
  snapshot: Record<string, any>,
  specs: string[],
  outputDir: string,
  iconOptions: IconOptions = {},
): Promise<{ views: MapView[]; gaps: string[] }> {
  const views: MapView[] = [],
    gaps: string[] = [];
  await mkdir(outputDir, { recursive: true });
  if (!moduleCurrent(snapshot, "visibleMap"))
    return { views, gaps: ["visibleMap 尚无本回合数据。"] };
  const players = mapPlayers(snapshot);
  const iconFields = new Set<string>([
    "YIELD_FOOD",
    "YIELD_PRODUCTION",
    "YIELD_GOLD",
    "YIELD_SCIENCE",
    "YIELD_CULTURE",
    "YIELD_FAITH",
    "DISTRICT_CITY_CENTER",
    "UNIT_ARCHER",
    "damage",
    "moves",
  ]);
  const allCells = mapCells(snapshot);
  for (const c of allCells)
    for (const field of ["resourceType", "districtType", "improvementType"])
      if (c.facts?.[field]) iconFields.add(c.facts[field]);
  for (const p of players.values())
    if (p.civilizationType) iconFields.add(p.civilizationType);
  const units = moduleCurrent(snapshot, "units") ? records(snapshot.units) : [];
  const ownCities = moduleCurrent(snapshot, "cities")
    ? records(snapshot.cities)
    : [];
  const cities = [
    ...ownCities,
    ...records(snapshot.visibleMap?.worldIndex?.cities).filter(
      (c) => !ownCities.some((o) => coordinateKey(o) === coordinateKey(c)),
    ),
  ];
  for (const u of units) iconFields.add(u.type);
  for (const r of records(snapshot.visibleMap?.worldIndex?.resources))
    if (r.resourceType) iconFields.add(r.resourceType);
  const icons = await resolveMapIcons([...iconFields], iconOptions);
  const missingIcons = new Set<string>();
  const identity = {
    exportId: snapshot.source.exportId,
    sessionId: snapshot.session.sessionId,
    gameTurn: snapshot.session.gameTurn,
    localPlayerId: snapshot.localPlayer.localPlayerId,
  };
  let own = 0,
    foreign = 0;
  const markedUnits: Record<string, any>[] = units.map((u) => ({
    ...u,
    marker:
      u.ownerPlayerId === identity.localPlayerId
        ? `U${++own}`
        : `V${++foreign}`,
  }));
  const markedCities: Record<string, any>[] = cities.map((c, i) => ({
    ...c,
    marker: `C${i + 1}`,
  }));
  if (snapshot.visibleMap.truncated)
    gaps.push(
      `地图源数据截断：${snapshot.visibleMap.tiles.length} 个地块，配置上限 ${snapshot.visibleMap.tileLimit ?? "?"}。`,
    );
  if (snapshot.visibleMap.worldIndex?.truncated)
    gaps.push("世界索引已截断，索引之外保持未知。");
  for (const [index, spec] of specs.entries()) {
    const parsed = parseMapSpec(spec);
    if ("error" in parsed) {
      gaps.push(parsed.error);
      continue;
    }
    const resolved =
      parsed.level === "world"
        ? parsed.mark
          ? resolveFocus(snapshot, parsed.mark)
          : undefined
        : resolveFocus(
            snapshot,
            parsed.focus ?? { kind: "selection", value: "" },
          );
    if (resolved && "error" in resolved) {
      gaps.push(resolved.error);
      continue;
    }
    const focus = resolved;
    const limit =
      parsed.level === "world"
        ? undefined
        : clampRadius(parsed.radius, parsed.level);
    if (limit?.note) gaps.push(limit.note);
    const radius = limit?.radius;
    const cells =
      parsed.level === "world" ? allCells : mapCells(snapshot, focus, radius);
    const pages = parsed.level === "world" ? [cells] : paginateCells(cells);
    for (const [pageIndex, pageCells] of pages.entries()) {
      const keys = new Set(pageCells.map(coordinateKey));
      const pageUnits = markedUnits.filter((u) => keys.has(coordinateKey(u))),
        pageCities = markedCities.filter((c) => keys.has(coordinateKey(c)));
      const layers: MapView["layer"][] =
        parsed.level === "world" ? ["overview"] : ["yields", "operations"];
      for (const layer of layers) {
        let stem = path.join(
          outputDir,
          `${parsed.level}-${index + 1}-${layer}-${pageIndex + 1}`,
        );
        const focusedEntity =
          focus?.kind === "city"
            ? ownCities.find((c) => c.id === focus.id)
            : undefined;
        const { svg, missingIcons: missing } = renderAtlasSvg(snapshot, {
          layer,
          cells: pageCells,
          focus: { ...focusedEntity, ...focus },
          radius,
          icons,
          page: pageIndex + 1,
          pageCount: pages.length,
        });
        missing.forEach((f) => missingIcons.add(f));
        const rendered = await rasterizeSvg(svg);
        const sha256 = createHash("sha256").update(rendered.png).digest("hex");
        stem += `-${sha256.slice(0,12)}`;
        const image = {
          path: `${stem}.png`,
          svgPath: `${stem}.svg`,
          tiles: pageCells.filter((c) => c.facts || c.visibility === "fog")
            .length,
          missingTiles: pageCells.filter((c) => c.visibility === "missing")
            .length,
          width: rendered.width,
          height: rendered.height,
          sha256,
        };
        const dataPath = `${stem}.json`;
        const places: Record<string, unknown> = {
          cities: pageCities.map((c) => ({
            marker: c.marker,
            id: c.id,
            name: c.name,
            x: c.x,
            y: c.y,
            ownerPlayerId: c.ownerPlayerId,
          })),
          units: pageUnits.map((u) => ({
            marker: u.marker,
            id: u.id,
            name: u.name,
            x: u.x,
            y: u.y,
            ownerPlayerId: u.ownerPlayerId,
          })),
        };
        if (parsed.level !== "world")
          places.tiles = pageCells.map((c) => ({
            x: c.x,
            y: c.y,
            visibility: c.visibility,
            observedTurn: c.observedTurn,
          }));
        const data = {
          identity,
          level: parsed.level,
          layer,
          page: pageIndex + 1,
          pageCount: pages.length,
          focus,
          radius,
          image,
          players: [...players.values()],
          cells: pageCells,
          units: pageUnits,
          cities: pageCities,
          worldResources: records(
            snapshot.visibleMap?.worldIndex?.resources,
          ).filter((r) => keys.has(coordinateKey(r))),
          icons: [...icons.values()].map(({ uri, ...metadata }) => metadata),
          missingIcons: missing,
          coverage: {
            truncated: snapshot.visibleMap.truncated,
            exportedTiles: snapshot.visibleMap.tiles.length,
            revealedTiles: snapshot.visibleMap.revealedTileCount,
          },
          legend: {
            coordinates:
              "odd-r; +y north; river W=east, NW=southeast, NE=southwest",
            ownership:
              "tile badge=tile owner; unit badge=unit owner; P#=player; C#=city; U#=own unit; V#=visible foreign unit",
            values: "0=observed zero; ∅=observed empty; ?=unknown",
            history:
              "hatched terrain and T#=last observed turn; historical facts may have changed",
            borders:
              "solid=observed border; dashed=adjacent ownership unknown or historical",
          },
        };
        await writeFile(image.svgPath, svg, "utf8");
        await writeFile(image.path, rendered.png);
        await writeFile(dataPath, JSON.stringify(data, null, 2), "utf8");
        views.push({
          level: parsed.level,
          layer,
          radius,
          focus,
          page: pageIndex + 1,
          pageCount: pages.length,
          identity,
          image,
          dataPath,
          places,
        });
      }
    }
  }
  if (missingIcons.size)
    gaps.push(
      `部分图标使用名称缩写：${[...missingIcons].join(", ")}。完整类型和来源见地图 dataPath。`,
    );
  return { views, gaps };
}
function clampRadius(
  radius: number | undefined,
  level: "region" | "local",
): { radius: number; note?: string } {
  const requested = radius ?? DEFAULT_MAP_RADIUS[level];
  if (!Number.isInteger(requested) || requested < 1)
    return {
      radius: DEFAULT_MAP_RADIUS[level],
      note: `半径 ${String(radius)} 无效，已改用 ${DEFAULT_MAP_RADIUS[level]}。`,
    };
  if (requested > MAX_MAP_RADIUS)
    return {
      radius: MAX_MAP_RADIUS,
      note: `半径 ${requested} 超过单次上限，已改为 ${MAX_MAP_RADIUS}。`,
    };
  return { radius: requested };
}

function resolveFocus(
  snapshot: Record<string, any>,
  focus: { kind: FocusKind; value: string },
): ResolvedFocus | { error: string } {
  if (focus.kind === "coord") {
    const match = focus.value.match(/^(-?\d+)\s*,\s*(-?\d+)$/);
    if (!match) return { error: `坐标无法解析：${focus.value}` };
    return { kind: "coord", x: Number(match[1]), y: Number(match[2]) };
  }
  if (focus.kind === "selection") {
    const selectedUnit =
      snapshot.selection?.unit?.status === "selected"
        ? snapshot.selection.unit.id
        : undefined;
    const selectedCity =
      snapshot.selection?.city?.status === "selected"
        ? snapshot.selection.city.id
        : undefined;
    const unit = selectedUnit
      ? arrayOf(snapshot.units).find((item) => item.id === selectedUnit)
      : undefined;
    const city = selectedCity
      ? arrayOf(snapshot.cities).find((item) => item.id === selectedCity)
      : undefined;
    const entity = unit ?? city;
    if (!entity || !Number.isInteger(entity.x) || !Number.isInteger(entity.y))
      return { error: "当前没有选中的城市或单位。" };
    return {
      kind: unit ? "unit" : "city",
      id: text(entity.id),
      name: text(entity.name),
      x: entity.x,
      y: entity.y,
    };
  }
  const entities =
    focus.kind === "city" ? arrayOf(snapshot.cities) : arrayOf(snapshot.units);
  const found = matchEntity(entities, focus.value);
  if ("error" in found) return found;
  return {
    kind: focus.kind,
    id: text(found.entity.id),
    name: text(found.entity.name),
    x: numberOf(found.entity.x),
    y: numberOf(found.entity.y),
  };
}

function matchEntity(
  entities: Array<Record<string, any>>,
  value: string,
): { entity: Record<string, any> } | { error: string } {
  const exactId = entities.find((entity) => entity.id === value);
  if (exactId) return { entity: exactId };
  const exactName = entities.filter((entity) => entity.name === value);
  if (exactName.length === 1) return { entity: exactName[0]! };
  const contains = entities.filter(
    (entity) => typeof entity.name === "string" && entity.name.includes(value),
  );
  if (contains.length === 1) return { entity: contains[0]! };
  const matched = exactName.length > 1 ? exactName : contains;
  const label = (entity: Record<string, any>) =>
    `${entity.name ?? entity.type ?? "未命名"} id=${entity.id ?? "?"} (${entity.x},${entity.y}) owner=${entity.ownerPlayerId ?? "?"}`;
  if (matched.length > 1)
    return {
      error: `「${value}」对应多个目标：${matched.map(label).join("；")}`,
    };
  return {
    error: `找不到「${value}」。可选：${entities.map(label).join("；") || "无"}`,
  };
}

function arrayOf(value: unknown): Array<Record<string, any>> {
  return Array.isArray(value)
    ? (value.filter((item) => item && typeof item === "object") as Array<
        Record<string, any>
      >)
    : [];
}

function isFocusKind(value: string | undefined): value is FocusKind {
  return (
    value === "city" ||
    value === "unit" ||
    value === "coord" ||
    value === "selection"
  );
}

function text(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function numberOf(value: unknown): number {
  return typeof value === "number" ? value : Number.NaN;
}
