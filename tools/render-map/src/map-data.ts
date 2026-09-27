export type MapRecord = Record<string, any>;
export type FieldStatus = "known" | "empty" | "unknown";
export interface MapCell {
  x: number;
  y: number;
  displayX: number;
  displayY: number;
  visibility: "visible" | "remembered" | "fog" | "missing" | "unexplored";
  facts?: MapRecord;
  fieldStatus: Record<string, FieldStatus>;
  observedTurn?: number;
  observedAt?: string;
}
export interface MapPlayer {
  id: number;
  name: string;
  civilizationType?: string;
  color: string;
  kind: "own" | "major" | "city-state" | "unknown";
  relationship?: string;
}
export const coordinateKey = (p: MapRecord): string => `${p.x},${p.y}`;
export const moduleCurrent = (s: MapRecord, name: string): boolean =>
  Array.isArray(s.modules) &&
  s.modules.includes(name) &&
  s.moduleStatus?.[name]?.capturedTurn === s.session?.gameTurn;
export const records = (v: unknown): MapRecord[] =>
  Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : [];
export function hexDistance(
  a: { x: number; y: number },
  b: { x: number; y: number },
): number {
  const cube = (p: typeof a) => {
    const q = p.x - (p.y - (Math.abs(p.y) % 2)) / 2;
    return [q, -q - p.y, p.y];
  };
  const ac = cube(a),
    bc = cube(b);
  return Math.max(...ac.map((value, i) => Math.abs(value - bc[i]!)));
}
export function neighborCoordinates(p: {
  x: number;
  y: number;
}): Array<{ x: number; y: number }> {
  const odd = Math.abs(p.y) % 2;
  return [
    { x: p.x + 1, y: p.y },
    { x: p.x + odd, y: p.y - 1 },
    { x: p.x + odd - 1, y: p.y - 1 },
    { x: p.x - 1, y: p.y },
    { x: p.x + odd - 1, y: p.y + 1 },
    { x: p.x + odd, y: p.y + 1 },
  ];
}

export function normalizeCoordinate(
  s: MapRecord,
  x: number,
  y: number,
): { x: number; y: number } | undefined {
  const topology = s.extensions?.mapKnowledge;
  if (Number.isInteger(topology?.height) && topology.height > 0) {
    if (topology.wrapY)
      y = ((y % topology.height) + topology.height) % topology.height;
    else if (y < 0 || y >= topology.height) return undefined;
  }
  if (Number.isInteger(topology?.width) && topology.width > 0) {
    if (topology.wrapX)
      x = ((x % topology.width) + topology.width) % topology.width;
    else if (x < 0 || x >= topology.width) return undefined;
  }
  return { x, y };
}

export function mapCells(
  s: MapRecord,
  focus?: { x: number; y: number },
  radius?: number,
): MapCell[] {
  if (!moduleCurrent(s, "visibleMap")) return [];
  const tiles = new Map(
    records(s.visibleMap?.tiles).map((t) => [coordinateKey(t as any), t]),
  );
  const extension = s.extensions?.mapKnowledge;
  const memory =
    extension?.sessionId === s.session?.sessionId &&
    extension?.localPlayerId === s.localPlayer?.localPlayerId
      ? new Map(
          records(extension.tiles).map((t) => [coordinateKey(t as any), t]),
        )
      : new Map<string, MapRecord>();
  const coordinates: Array<{
    x: number;
    y: number;
    displayX: number;
    displayY: number;
  }> = [];
  const seen = new Set<string>();
  if (focus && radius !== undefined) {
    for (let y = focus.y + radius; y >= focus.y - radius; y--)
      for (let x = focus.x - radius - 1; x <= focus.x + radius + 1; x++) {
        if (hexDistance({ x, y }, focus) > radius) continue;
        const normalized = normalizeCoordinate(s, x, y);
        if (!normalized || seen.has(coordinateKey(normalized))) continue;
        coordinates.push({ ...normalized, displayX: x, displayY: y });
        seen.add(coordinateKey(normalized));
      }
  } else {
    if (
      extension?.width > 0 &&
      extension?.height > 0 &&
      extension.width * extension.height <= 100000
    ) {
      for (let y = extension.height - 1; y >= 0; y--)
        for (let x = 0; x < extension.width; x++)
          coordinates.push({ x, y, displayX: x, displayY: y });
    } else
      for (const t of tiles.values())
        coordinates.push({ x: t.x, y: t.y, displayX: t.x, displayY: t.y });
    const extras = [
      ...(moduleCurrent(s, "cities") ? records(s.cities) : []),
      ...(moduleCurrent(s, "units") ? records(s.units) : []),
      ...records(s.visibleMap?.worldIndex?.cities),
      ...records(s.visibleMap?.worldIndex?.resources),
    ];
    for (const p of coordinates) seen.add(coordinateKey(p));
    for (const e of extras)
      if (
        Number.isInteger(e.x) &&
        Number.isInteger(e.y) &&
        !seen.has(coordinateKey(e as any))
      ) {
        coordinates.push({ x: e.x, y: e.y, displayX: e.x, displayY: e.y });
        seen.add(coordinateKey(e as any));
      }
  }
  return coordinates.map((p) => {
    const t = tiles.get(coordinateKey(p)),
      k = memory.get(coordinateKey(p));
    if (t?.visibleNow)
      return {
        ...p,
        visibility: "visible",
        facts: t,
        fieldStatus: k?.fieldStatus ?? {},
      };
    if (t && k?.lastObserved) {
      const old = k.lastObserved;
      return {
        ...p,
        visibility: "remembered",
        facts: old.facts,
        fieldStatus: old.fieldStatus ?? {},
        observedTurn: old.observedTurn,
        observedAt: old.observedAt,
      };
    }
    return {
      ...p,
      visibility: t
        ? "fog"
        : extension?.width > 0 &&
            extension?.height > 0 &&
            s.visibleMap?.truncated === false && s.visibleMap?.confidence === "confirmed"
          ? "unexplored"
          : "missing",
      fieldStatus: {},
    };
  });
}

/** Tile count is never reduced. Large requests become readable, aligned pages. */
export function paginateCells(
  cells: MapCell[],
  columns = 7,
  rows = 7,
): MapCell[][] {
  if (!cells.length) return [[]];
  const minX = Math.min(...cells.map((c) => c.displayX)),
    maxY = Math.max(...cells.map((c) => c.displayY));
  const pages = new Map<string, MapCell[]>();
  for (const cell of cells) {
    const key = `${Math.floor((maxY - cell.displayY) / rows)},${Math.floor((cell.displayX - minX) / columns)}`;
    const group = pages.get(key) ?? [];
    group.push(cell);
    pages.set(key, group);
  }
  return [...pages.entries()]
    .sort(([a], [b]) => {
      const aa = a.split(",").map(Number),
        bb = b.split(",").map(Number);
      return aa[0]! - bb[0]! || aa[1]! - bb[1]!;
    })
    .map(([, page]) => page);
}

export function mapPlayers(s: MapRecord): Map<number, MapPlayer> {
  const ids = new Set<number>([s.localPlayer.localPlayerId]);
  for (const u of moduleCurrent(s, "units") ? records(s.units) : [])
    ids.add(u.ownerPlayerId);
  for (const c of mapCells(s))
    if (Number.isInteger(c.facts?.ownerPlayerId))
      ids.add(c.facts!.ownerPlayerId);
  for (const c of records(s.visibleMap?.worldIndex?.cities))
    if (Number.isInteger(c.ownerPlayerId)) ids.add(c.ownerPlayerId);
  const met = new Map(
    (moduleCurrent(s, "diplomacyPublic")
      ? records(s.diplomacy?.metPlayers)
      : []
    ).map((p) => [p.playerId, p]),
  );
  const states = new Map(
    (moduleCurrent(s, "cityStates") &&
    s.cityStates?.availability === "available"
      ? records(s.cityStates.cityStates)
      : []
    ).map((p) => [p.playerId, p]),
  );
  return new Map(
    [...ids]
      .filter(Number.isInteger)
      .sort((a, b) => a - b)
      .map((id) => {
        const own = id === s.localPlayer.localPlayerId,
          publicPlayer = met.get(id),
          state = states.get(id);
        const civilizationType = own
          ? s.localPlayer.civilizationType
          : (publicPlayer?.civilizationType ?? state?.type);
        return [
          id,
          {
            id,
            civilizationType,
            name: own
              ? civilizationType
              : (publicPlayer?.civilizationType ?? state?.name ?? `P${id}`),
            color: own
              ? "#216eae"
              : `hsl(${Math.round((id * 137.508) % 360)},48%,40%)`,
            kind: own
              ? "own"
              : publicPlayer
                ? "major"
                : state
                  ? "city-state"
                  : "unknown",
            relationship: own ? "self" : publicPlayer?.relationship,
          },
        ];
      }),
  );
}
