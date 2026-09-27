import assert from "node:assert/strict";
import {
  coordinateKey as key,
  mapPlayers,
  moduleCurrent,
  records,
  normalizeCoordinate,
  type MapCell,
  type MapRecord,
} from "./map-data.js";
import { mapLabel, type MapIcon } from "./icons.js";
export interface AtlasOptions {
  layer: "overview" | "yields" | "operations";
  cells: MapCell[];
  focus?: MapRecord;
  radius?: number;
  icons: Map<string, MapIcon>;
  title?: string;
  page?: number;
  pageCount?: number;
}
export function renderAtlasSvg(
  s: MapRecord,
  options: AtlasOptions,
): { svg: string; missingIcons: string[] } {
  const o = { view: options.layer, title: options.title },
    overview = options.layer === "overview",
    radius = options.radius ?? 3;
  const focus: MapRecord = options.focus ?? {};
  const cells = options.cells,
    cellByKey = new Map(cells.map((c) => [key(c), c]));
  const scope: Array<{ x: number; y: number }> = cells;
  const scopeKeys = new Set(scope.map(key));
  const rawUnits: MapRecord[] = moduleCurrent(s, "units")
    ? records(s.units)
    : [];
  const ownCities: MapRecord[] = moduleCurrent(s, "cities")
    ? records(s.cities)
    : [];
  const cities: MapRecord[] = [
    ...ownCities,
    ...records(s.visibleMap?.worldIndex?.cities).filter(
      (c) => !ownCities.some((o) => key(o) === key(c)),
    ),
  ];
  const localId: number = s.localPlayer.localPlayerId;
  const tm = new Map<string, MapRecord>(
    cells
      .filter(
        (c) => c.visibility !== "missing" && c.visibility !== "unexplored",
      )
      .map((c) => [
        key(c),
        {
          ...(c.facts ?? { x: c.x, y: c.y }),
          visibleNow:
            c.visibility === "visible" || c.visibility === "remembered",
          historical: c.visibility === "remembered",
          observedTurn: c.observedTurn,
          fieldStatus: c.fieldStatus,
        },
      ]),
  );
  const rawTiles: MapRecord[] = [...tm.values()];
  const cm = new Map<string, MapRecord>(
    cities.map((c, i) => [key(c as any), { ...c, marker: `C${i + 1}` }]),
  );
  const unitMarkers = new Map<string, string>();
  let ownCount = 0,
    foreignCount = 0;
  for (const u of rawUnits)
    unitMarkers.set(
      u.id,
      u.ownerPlayerId === localId ? `U${++ownCount}` : `V${++foreignCount}`,
    );
  const um = new Map<string, MapRecord[]>();
  for (const u of rawUnits) {
    const a = um.get(key(u as any)) ?? [];
    a.push(u);
    um.set(key(u as any), a);
  }
  const includedUnits = rawUnits.filter((u) => scopeKeys.has(key(u as any))),
    includedCities = cities.filter((c) => scopeKeys.has(key(c as any)));
  const visible = cells.filter((c) => c.visibility === "visible").length,
    fog = cells.filter(
      (c) => c.visibility === "fog" || c.visibility === "remembered",
    ).length,
    missing = cells.filter((c) => c.visibility === "missing").length;
  const extent = {
    minX: cells.length ? Math.min(...cells.map((c) => c.displayX)) : 0,
    maxX: cells.length ? Math.max(...cells.map((c) => c.displayX)) : 0,
    minY: cells.length ? Math.min(...cells.map((c) => c.displayY)) : 0,
    maxY: cells.length ? Math.max(...cells.map((c) => c.displayY)) : 0,
  };
  const assetUris = new Map<string, string>(),
    labels: Record<string, string> = {},
    missingIcons = new Set<string>();
  for (const [field, icon] of options.icons) {
    if (icon.uri) assetUris.set(field, icon.uri);
    labels[field] = icon.label;
  }
  const players = mapPlayers(s);
  const esc = (s: any) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const text = (
    x: any,
    y: any,
    s: any,
    size: any = 15,
    color: any = "#344959",
    bold: any = 500,
    anchor: any = "start",
  ) =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${bold}" text-anchor="${anchor}">${esc(s)}</text>`;
  const R = overview
      ? Math.max(
          2,
          Math.min(
            22,
            940 / ((extent.maxX - extent.minX + 1.5) * Math.sqrt(3)),
            840 / (1.5 * (extent.maxY - extent.minY) + 2),
          ),
        )
      : 74,
    W = Math.sqrt(3) * R;
  const pt = (t: any) => {
    const c = cellByKey.get(key(t));
    const x = c?.displayX ?? t.x,
      y = c?.displayY ?? t.y;
    return {
      x: 94 + (x - extent.minX + (Math.abs(y) % 2) * 0.5) * W,
      y: 139 + R + (extent.maxY - y) * R * 1.5,
    };
  };
  const verts = (p: any, r: any = R) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = ((i * 60 - 30) * Math.PI) / 180;
      return [p.x + r * Math.cos(a), p.y + r * Math.sin(a)];
    });
  const hex = (p: any, r: any = R) =>
    verts(p, r)
      .map((a) => a.join(","))
      .join(" ");
  const icon = (
    field: any,
    x: any,
    y: any,
    size: any = 22,
    opacity: any = 1,
  ) => {
    if (!assetUris.has(field)) {
      missingIcons.add(field);
      return (
        `<rect x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" rx="3" fill="#fff" stroke="#647784"/>` +
        text(
          x,
          y + 4,
          mapLabel(field).slice(0, 3),
          Math.min(size * 0.32, 11),
          "#415663",
          700,
          "middle",
        )
      );
    }
    return `<image data-field="${esc(field)}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" opacity="${opacity}" href="${assetUris.get(field)}"/>`;
  };
  const badge = (
    id: any,
    x: any,
    y: any,
    size: any = 18,
    withId: any = true,
  ) => {
    const p = players.get(id);
    if (!p) return text(x, y + 4, "?", 14, "#677886", 600, "middle");
    let out =
      p.civilizationType && assetUris.has(p.civilizationType)
        ? icon(p.civilizationType, x, y, size)
        : `<circle cx="${x}" cy="${y}" r="${size / 2}" fill="white" stroke="${p.color}" stroke-width="2"/>` +
          text(
            x,
            y + 4,
            p.civilizationType ? mapLabel(p.civilizationType).slice(0, 2) : "?",
            p.civilizationType ? 9 : 12,
            p.color,
            700,
            "middle",
          );
    if (withId)
      out += text(x + size / 2 + 3, y + 5, `P${id}`, 12, p.color, 700);
    return out;
  };
  const drawnGlyphs = new Map<string, string>();
  function glyph(
    kind: any,
    x: any,
    y: any,
    size: any = 18,
    color: any = "#527555",
  ) {
    const shapes: Record<string, string> = {
      hill: "M-15 8Q-6-10 0 1Q8-9 15 8Z",
      mountain: "M-16 11L-5-14 3 0 10-9 18 11Z",
      forest: "M-8-13L-17 3H-11L-17 11H2L-4 3H1Z M9-9L2 3H6L1 11H20L14 3H18Z",
      fresh: "M0-14Q-11 0-10 5A10 10 0 0 0 10 5Q11 0 0-14Z",
      flood: "M-17-4Q-8-13 0-4T17-4 M-17 6Q-8-3 0 6T17 6",
      volcano: "M-17 12L-5-8 5-8 17 12Z M-5-14L-8-21 M3-14L8-20",
      marsh: "M-15 10H15 M-6 8V-10 M-6-3L-13-8 M6 8V-15 M6-4L13-10",
      road: "M-15-3H15 M-15 3H15",
      wonder: "M0-15L4-4 16-4 7 3 10 15 0 8-10 15-7 3-16-4-4-4Z",
    };
    const d = shapes[kind === "jungle" ? "forest" : kind];
    if (!d) return "";
    drawnGlyphs.set(kind, color);
    return `<g transform="translate(${x},${y}) scale(${size / 32})"><path d="${d}" fill="${["hill", "mountain", "forest", "jungle", "fresh", "wonder"].includes(kind) ? color : "none"}" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
  }
  function terrainColor(t: any) {
    if (!t) return "#f6f7f8";
    if (!t.visibleNow) return "#e3e6e8";
    if (t.isWater) return "#dcecf6";
    if (t.isMountain) return "#d9dce0";
    const a = t.terrainType ?? "";
    if (a.includes("SNOW")) return "#eff2f3";
    if (a.includes("TUNDRA")) return "#e0e9e3";
    if (a.includes("DESERT")) return "#f4e5c3";
    if (a.includes("PLAINS")) return "#ecebcf";
    return "#e0edd6";
  }
  function tileBase(q: any) {
    const p = pt(q),
      t = tm.get(key(q));
    let a = `<g data-tile="${key(q)}"><polygon points="${hex(p)}" fill="${terrainColor(t)}" stroke="#b3c0c8" stroke-width="${overview ? 0.6 : 1.25}"/>`;
    if (!t)
      a += `<polygon points="${hex(p)}" fill="${cellByKey.get(key(q))?.visibility === "unexplored" ? "#ccd6df" : "url(#missing)"}"/>`;
    else if (!t.visibleNow || t.historical)
      a += `<polygon points="${hex(p)}" fill="url(#fog)"/>`;
    if (!overview) {
      a += text(p.x, p.y - 57, key(q), 12, "#5b7080", 600, "middle");
      if (!t || !t.visibleNow)
        a +=
          text(p.x, p.y + 2, "?", 26, "#7a8992", 600, "middle") +
          text(
            p.x,
            p.y + 27,
            t
              ? "迷雾"
              : cellByKey.get(key(q))?.visibility === "unexplored"
                ? "未探索"
                : "缺测",
            12,
            "#647986",
            500,
            "middle",
          );
      else if (t.ownerPlayerId !== undefined)
        a += badge(t.ownerPlayerId, p.x - 22, p.y - 38, 18);
      else
        a += text(
          p.x - 22,
          p.y - 34,
          t.fieldStatus?.ownerPlayerId === "empty" ? "∅" : "?",
          14,
          "#6c7f8a",
          700,
          "middle",
        );
    }
    return a + "</g>";
  }
  function neighbors(t: any) {
    const a = t.y & 1;
    return [
      { x: t.x + 1, y: t.y },
      { x: t.x + a, y: t.y - 1 },
      { x: t.x + a - 1, y: t.y - 1 },
      { x: t.x - 1, y: t.y },
      { x: t.x + a - 1, y: t.y + 1 },
      { x: t.x + a, y: t.y + 1 },
    ];
  }
  function borders() {
    let a = "";
    for (const q of scope) {
      const t = tm.get(key(q));
      if (!t?.visibleNow || t.ownerPlayerId === undefined) continue;
      const v = verts(pt(q), R - (overview ? 2 : 5)),
        p = players.get(t.ownerPlayerId)!;
      neighbors(q).forEach((n, i) => {
        const normalized = normalizeCoordinate(s, n.x, n.y);
        const nt = normalized ? tm.get(key(normalized)) : undefined;
        if (nt?.visibleNow && nt.ownerPlayerId === t.ownerPlayerId) return;
        const certain =
          nt?.visibleNow &&
          !nt.historical &&
          !t.historical &&
          (nt.ownerPlayerId !== undefined ||
            nt.fieldStatus?.ownerPlayerId === "empty");
        a += `<path d="M${v[i].join(" ")}L${v[(i + 1) % 6].join(" ")}" fill="none" stroke="${p.color}" stroke-width="${overview ? 1.8 : 3}" ${certain ? "" : 'stroke-dasharray="4 3"'}/>`;
      });
    }
    return a;
  }
  function riverEdges() {
    let a = "";
    for (const q of scope) {
      const t = tm.get(key(q));
      if (!t?.visibleNow) continue;
      const v = verts(pt(q));
      // Game Base/Assets/Maps/BalanceMaps/Mirror.Lua DoRiver confirms:
      // SetWOfRiver is the E edge; SetNWOfRiver is SE; SetNEOfRiver is SW.
      for (const [field, color, width] of [
        ["riverEdges", "#1687b2", overview ? 1.5 : 3.8],
        ["cliffEdges", "#5d626b", overview ? 1.6 : 4.5],
      ])
        for (const edge of t[field] ?? []) {
          const i = ({ W: 0, NW: 1, NE: 2 } as Record<string, number>)[edge];
          assert.notEqual(i, undefined);
          a += `<line data-edge-source="${key(t)}:${edge}" x1="${v[i][0]}" y1="${v[i][1]}" x2="${v[i + 1][0]}" y2="${v[i + 1][1]}" stroke="${color}" stroke-width="${width}" ${field === "cliffEdges" ? 'stroke-dasharray="2 3"' : ""} stroke-linecap="round"/>`;
        }
    }
    return a;
  }
  const yy: string[] = [
    "YIELD_FOOD",
    "YIELD_PRODUCTION",
    "YIELD_GOLD",
    "YIELD_SCIENCE",
    "YIELD_CULTURE",
    "YIELD_FAITH",
  ];
  function localTile(q: any) {
    const t = tm.get(key(q)) ?? {};
    if (
      !t.visibleNow &&
      !(o.view === "operations" && (cm.has(key(q)) || um.has(key(q))))
    )
      return "";
    const p = pt(q);
    let a = "";
    if (t.isMountain) a += glyph("mountain", p.x, p.y - 20, 22, "#627079");
    else if (t.isHills)
      a += glyph(
        "hill",
        p.x - (t.featureType ? 16 : 0),
        p.y - 18,
        18,
        "#8b7f60",
      );
    if (t.featureType?.includes("FLOODPLAINS"))
      a += glyph("flood", p.x, p.y - 20, 21, "#7c9675");
    else if (t.featureType === "FEATURE_JUNGLE")
      a += glyph("jungle", p.x + (t.isHills ? 8 : 0), p.y - 20, 21, "#365f47");
    else if (t.featureType === "FEATURE_FOREST")
      a += glyph("forest", p.x + (t.isHills ? 8 : 0), p.y - 20, 21);
    else if (t.featureType === "FEATURE_VOLCANO")
      a += glyph("volcano", p.x, p.y - 20, 20, "#9d6e53");
    else if (t.featureType === "FEATURE_MARSH")
      a += glyph("marsh", p.x, p.y - 20, 20);
    else if (t.isNaturalWonder)
      a += glyph("wonder", p.x, p.y - 20, 22, "#b18926");
    if (t.isFreshWater) a += glyph("fresh", p.x - 51, p.y - 17, 15, "#1687b2");
    if (t.resourceType) a += icon(t.resourceType, p.x + 40, p.y - 26, 27);
    const city = cm.get(key(q)),
      here = um.get(key(q)) ?? [];
    if (o.view === "yields") {
      yy.forEach((k, i) => {
        const v = t.yields?.[k],
          x = p.x - 47 + (i % 3) * 43,
          y = p.y + 8 + Math.floor(i / 3) * 27;
        a +=
          icon(k, x, y, 20, v === undefined ? 0.32 : 1) +
          text(
            x + 13,
            y + 6,
            v === undefined
              ? "?"
              : Number.isInteger(v)
                ? v
                : Number(v.toFixed(1)),
            16,
            v === undefined ? "#7b8891" : "#203647",
            v === undefined ? 400 : 700,
          );
      });
      if (city)
        a += text(p.x, p.y + 64, city.name, 13, "#235c97", 700, "middle");
    } else {
      if (here.length) {
        here.slice(0, 3).forEach((u, i) => {
          const x = p.x + (i - (Math.min(here.length, 3) - 1) / 2) * 43,
            color = players.get(u.ownerPlayerId)!.color;
          a +=
            `<rect x="${x - 16}" y="${p.y - 7}" width="32" height="32" rx="3" fill="white" stroke="${color}" stroke-width="2"/>` +
            icon(u.type, x, p.y + 9, 28) +
            badge(u.ownerPlayerId, x + 14, p.y + 23, 13, false) +
            text(x, p.y + 39, unitMarkers.get(u.id), 11, color, 700, "middle");
        });
        if (here.length > 3)
          a += text(p.x + 40, p.y - 22, `+${here.length - 3}`, 12);
      }
      const fac = t.districtType ?? t.improvementType;
      if (fac)
        a += icon(
          fac,
          p.x - (here.length ? 12 : 0),
          p.y + (here.length ? 53 : 8),
          here.length ? 21 : 34,
        );
      if (t.routeType)
        a += glyph(
          "road",
          p.x + (here.length ? 16 : 0),
          p.y + 53,
          19,
          "#947245",
        );
      if (city)
        a += text(
          p.x + (here.length ? 25 : 0),
          p.y + (here.length ? 59 : 44),
          city.marker,
          12,
          "#235c97",
          700,
          "middle",
        );
      if (!here.length && !fac)
        a += text(
          p.x,
          p.y + 12,
          t.fieldStatus?.districtType === "empty" &&
            t.fieldStatus?.improvementType === "empty"
            ? "∅"
            : "?",
          16,
          "#8d969c",
          400,
          "middle",
        );
    }
    if (t.historical)
      a += text(
        p.x + 39,
        p.y - 42,
        `T${t.observedTurn}`,
        11,
        "#5b586a",
        700,
        "middle",
      );
    return `<g data-content="${key(q)}">${a}</g>`;
  }
  function overviewObjects() {
    let a = "";
    for (const q of scope) {
      const t = tm.get(key(q));
      if (t?.visibleNow) {
        const p = pt(q);
        if (t.isMountain)
          a += glyph("mountain", p.x, p.y, Math.max(4, R), "#627079");
        else if (t.isHills)
          a += glyph("hill", p.x, p.y, Math.max(4, R * 0.8), "#8b7f60");
        if (
          t.featureType === "FEATURE_FOREST" ||
          t.featureType === "FEATURE_JUNGLE"
        )
          a += glyph("forest", p.x, p.y, Math.max(4, R * 0.8));
      }
    }
    for (const r of records(s.visibleMap?.worldIndex?.resources)) {
      if (scopeKeys.has(key(r))) {
        const p = pt(r);
        a += icon(r.resourceType, p.x, p.y, Math.max(8, Math.min(18, R)));
      }
    }
    for (const c of includedCities) {
      const p = pt(c);
      a +=
        icon("DISTRICT_CITY_CENTER", p.x, p.y, 22) +
        text(
          p.x + 13,
          p.y - 7,
          `${cm.get(key(c))?.marker} ${c.name}`,
          14,
          "#234f7c",
          700,
        );
    }
    for (const q of scope) {
      const t = tm.get(key(q));
      if (
        t?.visibleNow &&
        t.districtType === "DISTRICT_CITY_CENTER" &&
        !cm.has(key(q))
      ) {
        const p = pt(q);
        a +=
          icon("DISTRICT_CITY_CENTER", p.x, p.y, 19) +
          text(
            p.x + 11,
            p.y - 9,
            `P${t.ownerPlayerId ?? "?"}`,
            11,
            players.get(t.ownerPlayerId)?.color ?? "#6b7680",
            700,
          );
      }
    }
    for (const [coord, us] of um) {
      if (!scopeKeys.has(coord)) continue;
      const p = pt(us[0]);
      us.forEach((u, i) => {
        a += `<circle cx="${p.x + i * 5}" cy="${p.y + 6}" r="4" fill="${players.get(u.ownerPlayerId)!.color}" stroke="white" stroke-width="1"/>`;
      });
    }
    return a;
  }
  function line(y: any) {
    return `<path d="M1080 ${y}H1410" stroke="#c5d0d9"/>`;
  }
  const localOwners: number[] = [
    ...new Set<number>([
      ...includedUnits.map((u) => u.ownerPlayerId),
      ...scope.flatMap((q) => {
        const id = tm.get(key(q))?.ownerPlayerId;
        return id === undefined ? [] : [id];
      }),
    ]),
  ];
  function playerLegend(start: any) {
    let a = "",
      row = 0;
    for (const id of localOwners) {
      const p = players.get(id)!,
        y = start + row++ * 36;
      const name = labels[p.civilizationType ?? ""] ?? p.name ?? "?";
      a += badge(id, 1091, y, 22) + text(1130, y + 5, name, 16, p.color, 600);
      a += text(
        1401,
        y + 5,
        p.relationship === "self"
          ? "己方"
          : ["war", "at-war"].includes(p.relationship ?? "")
            ? "交战"
            : p.relationship === "met"
              ? "已遇见"
              : "?",
        14,
        ["war", "at-war"].includes(p.relationship ?? "")
          ? "#b14a34"
          : "#667783",
        500,
        "end",
      );
    }
    return { svg: a, bottom: start + row * 36 };
  }
  function sidebar() {
    let a = text(
        1080,
        139,
        overview ? "文明" : o.view === "yields" ? "产出" : "设施",
        21,
        "#203c52",
        700,
      ),
      y = 177;
    if (o.view === "yields") {
      yy.forEach((k, i) => {
        const x = 1093 + (i % 3) * 109,
          cy = 177 + Math.floor(i / 3) * 38;
        a += icon(k, x, cy, 22) + text(x + 18, cy + 5, labels[k], 16);
      });
      y = 246;
    } else if (!overview) {
      const fs = [
        ...new Set(
          scope.flatMap((q) => {
            const t = tm.get(key(q));
            return t?.visibleNow
              ? [t.improvementType, t.districtType].filter(Boolean)
              : [];
          }),
        ),
      ];
      fs.slice(0, 8).forEach((f, i) => {
        const x = 1093 + (i % 2) * 163,
          cy = 177 + Math.floor(i / 2) * 38;
        a +=
          icon(f, x, cy, 27) +
          text(
            x + 20,
            cy + 5,
            labels[f] ?? f.replace(/.*?_/, "").slice(0, 7),
            16,
          );
      });
      y = 177 + Math.ceil(Math.min(fs.length, 8) / 2) * 38 + 4;
      const rs = [
        ...new Set(
          scope.flatMap((q) =>
            tm.get(key(q))?.resourceType ? [tm.get(key(q))?.resourceType] : [],
          ),
        ),
      ];
      if (rs.length) {
        a += line(y) + text(1080, y + 24, "资源", 16, "#203c52", 600);
        y += 49;
        rs.forEach((r, i) => {
          const x = 1093 + (i % 3) * 109,
            cy = y + Math.floor(i / 3) * 34;
          a +=
            icon(r, x, cy, 24) +
            text(x + 18, cy + 5, labels[r] ?? r.replace("RESOURCE_", ""), 15);
        });
        y += Math.ceil(rs.length / 3) * 34;
      }
    }
    a += line(y);
    const pl = playerLegend(y + 31);
    a += pl.svg;
    y = pl.bottom + 10;
    a += line(y);
    y += 34;
    if (overview) {
      a += text(1080, y, "城市", 19, "#203c52", 700);
      y += 30;
      for (const c of includedCities.slice(
        0,
        Math.max(0, Math.floor((960 - y) / 27)),
      )) {
        a += text(
          1080,
          y,
          `${cm.get(key(c))?.marker} ${c.name}  人口 ${c.population}`,
          17,
        );
        y += 27;
      }
      a += text(1080, y + 16, `视野 ${visible} · 迷雾 ${fog}`, 16, "#526878");
      y += 49;
      a += text(1080, y, `缺测 ${missing}`, 16, "#526878");
      y += 35;
    } else if (o.view === "operations") {
      const shown = Math.max(0, Math.min(9, Math.floor((990 - y) / 52)));
      a += text(
        1080,
        y,
        `单位 · ${Math.min(shown, includedUnits.length)}/${includedUnits.length}`,
        19,
        "#203c52",
        700,
      );
      y += 32;
      for (const u of includedUnits.slice(0, shown)) {
        a +=
          icon(u.type, 1093, y, 24) +
          text(
            1112,
            y + 5,
            `${unitMarkers.get(u.id)} ${String(u.name ?? mapLabel(u.type)).slice(0, 13)} · P${u.ownerPlayerId}`,
            15,
            players.get(u.ownerPlayerId)!.color,
            600,
          );
        y += 23;
        a +=
          icon("damage", 1090, y, 18) +
          text(1105, y + 5, u.damage ?? "?", 14) +
          icon("moves", 1163, y, 18) +
          text(
            1178,
            y + 5,
            u.movesRemaining === undefined
              ? "?"
              : `${u.movesRemaining}/${u.maxMoves ?? "?"}`,
            14,
          );
        y += 29;
      }
    } else {
      const rs = [
        ...new Set(
          scope.flatMap((q) =>
            tm.get(key(q))?.resourceType ? [tm.get(key(q))?.resourceType] : [],
          ),
        ),
      ];
      a += text(1080, y, "资源", 19, "#203c52", 700);
      y += 32;
      rs.forEach((r, i) => {
        const x = 1093 + (i % 2) * 163,
          cy = y + Math.floor(i / 2) * 38;
        a +=
          icon(r, x, cy, 28) +
          text(x + 22, cy + 5, labels[r] ?? r.replace("RESOURCE_", ""), 16);
      });
      y += Math.ceil(rs.length / 2) * 38 + 10;
    }
    if (o.view === "yields" && focus.name) {
      a += line(y) + text(1080, y + 34, focus.name, 20, "#203c52", 700);
      y += 64;
      for (const str of [
        `人口 ${focus.population} / 住房 ${focus.housing ?? "?"}`,
        `宜居度 ${focus.amenities ?? "?"} / 需要 ${focus.amenitiesNeeded ?? "?"}`,
        `${focus.currentProduction?.name ?? "生产未知"} · ${focus.turnsUntilComplete ?? "?"} 回合`,
        `${focus.currentProductionProgress ?? "?"} / ${focus.currentProductionCost ?? "?"} 生产进度`,
      ]) {
        a += text(1080, y, str, 16);
        y += 28;
      }
    }
    return a;
  }

  function visualLegend() {
    const head = 1080,
      row = 1111,
      gap = 29;
    const columns = [24, 282, 550, 826, 1140];
    let a = '<g id="visual-legend"><path d="M24 1052H1416" stroke="#bdcbd5"/>';
    for (const x of [262, 530, 806, 1120])
      a += `<path d="M${x} 1070V1253" stroke="#d7e0e6"/>`;
    ["地形", "地貌", "线条", "归属与编号", "状态"].forEach((label, i) => {
      a += text(columns[i], head, label, 17, "#203c52", 700);
    });
    const typeOf = (t: any) =>
      t.isMountain
        ? "mountain"
        : t.isWater
          ? "water"
          : t.terrainType?.includes("SNOW")
            ? "snow"
            : t.terrainType?.includes("TUNDRA")
              ? "tundra"
              : t.terrainType?.includes("DESERT")
                ? "desert"
                : t.terrainType?.includes("PLAINS")
                  ? "plains"
                  : "grass";
    const terrainTypes = new Map<string, MapRecord>();
    for (const q of scope) {
      const t = tm.get(key(q));
      if (t?.visibleNow && !terrainTypes.has(typeOf(t)))
        terrainTypes.set(typeOf(t), t);
    }
    const terrainNames: Record<string, string> = {
      mountain: "山脉",
      grass: "草原",
      plains: "平原",
      desert: "沙漠",
      tundra: "冻土",
      snow: "雪地",
      water: "水域",
    };
    [...terrainTypes.entries()].forEach(([k, t], i) => {
      const x = columns[0] + (i % 2) * 122,
        y = row + Math.floor(i / 2) * gap;
      a +=
        `<polygon points="${hex({ x: x + 12, y: y - 4 }, 10)}" fill="${terrainColor(t)}" stroke="#a6b6c2"/>` +
        text(x + 29, y + 1, terrainNames[k], 15);
    });
    const terrainRows = Math.ceil(terrainTypes.size / 2);
    a += text(
      columns[0],
      row + terrainRows * gap + 7,
      "x,y  地块坐标",
      14,
      "#526878",
    );
    a += text(
      columns[0],
      row + terrainRows * gap + 34,
      "↑  y 增大方向",
      14,
      "#526878",
    );

    const names: Record<string, string> = {
      jungle: "雨林",
      hill: "丘陵",
      mountain: "山脉",
      forest: "森林",
      fresh: "淡水",
      flood: "泛滥平原",
      volcano: "火山",
      marsh: "沼泽",
      wonder: "自然奇观",
    };
    const features = [...drawnGlyphs.entries()].filter(([k]) => k !== "road");
    features.forEach(([k, color], i) => {
      const x = columns[1] + (i % 2) * 125,
        y = row + Math.floor(i / 2) * gap;
      a +=
        glyph(k, x + 13, y - 4, 23, color) + text(x + 30, y + 1, names[k], 14);
    });

    let li = 0;
    const localColor = players.get(localId)!.color;
    const item = (label: string, draw: (x: number, y: number) => string) => {
      const y = row + li++ * gap;
      return (
        draw(columns[2] + 2, y - 5) + text(columns[2] + 47, y + 1, label, 14)
      );
    };
    if (
      scope.some(
        (q) => tm.get(key(q))?.visibleNow && tm.get(key(q))?.riverEdges?.length,
      )
    )
      a += item(
        "河流 · 格边",
        (x, y) =>
          `<path d="M${x} ${y}H${x + 34}" stroke="#1687b2" stroke-width="3.8" stroke-linecap="round"/>`,
      );
    if (
      scope.some(
        (q) => tm.get(key(q))?.visibleNow && tm.get(key(q))?.cliffEdges?.length,
      )
    )
      a += item(
        "悬崖 · 格边",
        (x, y) =>
          `<path d="M${x} ${y}H${x + 34}" stroke="#5d626b" stroke-width="4.5" stroke-dasharray="2 3"/>`,
      );
    if (drawnGlyphs.has("road"))
      a += item("道路 · 格内", (x, y) =>
        glyph("road", x + 17, y, 29, drawnGlyphs.get("road")),
      );
    a += item(
      "国界 · 文明色",
      (x, y) =>
        `<path d="M${x} ${y}H${x + 34}" stroke="${localColor}" stroke-width="3"/>`,
    );
    a += item(
      "历史 / 邻格归属未知",
      (x, y) =>
        `<path d="M${x} ${y}H${x + 34}" stroke="${localColor}" stroke-width="3" stroke-dasharray="4 3"/>`,
    );
    a += item(
      "六边格边线",
      (x, y) =>
        `<path d="M${x} ${y}H${x + 34}" stroke="#b3c0c8" stroke-width="1.25"/>`,
    );

    const markX = columns[3];
    if (overview) {
      a +=
        `<circle cx="${markX + 13}" cy="${row - 4}" r="4" fill="${localColor}" stroke="white"/>` +
        text(markX + 35, row + 1, "单位 · 文明色", 14);
      a +=
        icon("DISTRICT_CITY_CENTER", markX + 13, row + gap - 4, 22) +
        text(markX + 35, row + gap + 1, "城市", 14);
    } else {
      a +=
        `<polygon points="${hex({ x: markX + 16, y: row - 4 }, 16)}" fill="#e0edd6" stroke="#b3c0c8"/>` +
        badge(localId, markX + 16, row - 8, 13, false) +
        text(markX + 45, row + 1, "格顶徽记 · 地块归属", 14);
      a +=
        `<rect x="${markX + 1}" y="${row + gap - 17}" width="29" height="27" rx="3" fill="#fff" stroke="${localColor}" stroke-width="2"/>` +
        icon("UNIT_ARCHER", markX + 15, row + gap - 4, 22) +
        badge(localId, markX + 28, row + gap + 7, 12, false) +
        text(markX + 45, row + gap + 1, "单位角标 · 单位归属", 14);
    }
    a += text(markX, row + gap * 2 + 1, "C# 城市    P# 玩家", 14);
    if (!overview)
      a += text(markX, row + gap * 3 + 1, "U# 己方单位   V# 外方单位", 14);

    const statusX = columns[4];
    (
      [
        [
          "视野",
          terrainColor({ visibleNow: true, terrainType: "TERRAIN_GRASS" }),
        ],
        ["迷雾", "url(#fog)"],
        ["未探索", "#ccd6df"],
        ["缺测", "url(#missing)"],
      ] as Array<[string, string]>
    ).forEach(([label, fill], i) => {
      const y = row + i * gap;
      a += `<polygon points="${hex({ x: statusX + 13, y: y - 4 }, 11)}" fill="${i === 1 ? "#e3e6e8" : fill}" stroke="#a6b6c2"/>`;
      if (i === 1)
        a += `<polygon points="${hex({ x: statusX + 13, y: y - 4 }, 11)}" fill="${fill}"/>`;
      a += text(statusX + 36, y + 1, label, 14);
    });
    a +=
      text(statusX + 8, row + gap * 4 + 1, "?", 18, "#667886", 700) +
      text(statusX + 36, row + gap * 4 + 1, "未知数值 / 身份", 14);
    if (o.view === "operations") {
      a +=
        icon("damage", statusX + 13, row + gap * 5 - 4, 18) +
        text(statusX + 36, row + gap * 5 + 1, "已受伤害", 14);
      a +=
        icon("moves", statusX + 137, row + gap * 5 - 4, 18) +
        text(statusX + 154, row + gap * 5 + 1, "剩余/最大", 14);
    }
    a += text(
      24,
      1284,
      `视野 ${visible} · 迷雾 ${fog} · 未探索 ${cells.filter((c) => c.visibility === "unexplored").length} · 缺测 ${missing}    T# 上次观测回合    ∅ 已确认空    0 已确认零`,
      14,
      "#667886",
    );
    return a + "</g>";
  }
  const label =
    (o.title ??
      (overview
        ? "世界"
        : `${focus.name ?? "区域"} · ${o.view === "yields" ? "产出" : "设施与单位"}`)) +
    (options.pageCount && options.pageCount > 1
      ? ` · ${options.page}/${options.pageCount}`
      : "");
  const stamp = s.exportedAt.replace("T", " ").slice(0, 16);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1310" viewBox="0 0 1440 1310"><title>${esc(label)}</title><defs><style>text{font-family:'Noto Sans CJK SC',sans-serif;font-variant-numeric:tabular-nums}</style><pattern id="fog" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V10" stroke="#96a3af" stroke-width="1.5" opacity=".45"/></pattern><pattern id="missing" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r=".65" fill="#bcc5cc"/></pattern></defs><rect width="1440" height="1310" fill="#f8fafb"/>`;
  svg +=
    text(24, 37, label, 28, "#163548", 700) +
    text(24, 69, `第 ${s.session.gameTurn} 回合`, 17, "#526879");
  svg += text(1411, 37, stamp, 15, "#667886", 500, "end");
  if (!overview)
    svg += text(
      1411,
      69,
      `${focus.x ?? ""},${focus.y ?? ""} · 半径 ${radius}`,
      15,
      "#667886",
      500,
      "end",
    );
  svg += '<path d="M24 110H1416 M1050 125V1030" stroke="#bfcbd5"/>';
  svg += scope.map(tileBase).join("");
  svg += overview ? overviewObjects() : scope.map(localTile).join("");
  svg += borders() + riverEdges() + sidebar();
  svg += visualLegend();
  svg += "</svg>";
  return { svg, missingIcons: [...missingIcons] };
}
