export interface FairnessIssue {
  path: string;
  message: string;
}

const forbiddenKeyPatterns = [
  /hidden/i,
  /allPlayersPrivateState/i,
  /unmetPlayers/i,
  /secretDiplomacy/i,
  /privateDiplomacy/i,
  /otherPlayerPolicies/i,
  /otherPlayerTechs/i,
  /otherPlayerCivics/i,
  /invisibleUnits/i,
  /allKnowledge/i
];

export function runFairnessChecks(snapshot: unknown): FairnessIssue[] {
  const issues: FairnessIssue[] = [];
  const root = asRecord(snapshot);

  if (!root) {
    return [{ path: "$", message: "snapshot must be an object" }];
  }

  walkForbiddenKeys(root, "$", issues);

  if (asRecord(root.source)?.visibilityMode !== "player-visible") {
    issues.push({ path: "$.source.visibilityMode", message: "visibilityMode must be player-visible" });
  }

  const localPlayerId = asRecord(root.localPlayer)?.localPlayerId;
  const units = Array.isArray(root.units) ? root.units : [];
  for (const [index, value] of units.entries()) {
    const unit = asRecord(value);
    if (!unit) {
      continue;
    }
    const isOwnUnit = unit.ownerPlayerId === localPlayerId;
    if (!isOwnUnit && unit.visibility !== "visible-now") {
      issues.push({
        path: `$.units[${index}].visibility`,
        message: "non-local units must be currently visible"
      });
    }
    if (!isOwnUnit) {
      for (const key of [
        "movesRemaining", "maxMoves", "range", "buildCharges", "experience", "experienceForNextLevel",
        "level", "promotions", "militaryFormation", "upgradeCost", "canAct", "canPromote"
      ]) {
        if (key in unit) issues.push({ path: `$.units[${index}].${key}`, message: "foreign unit private action/experience state must not be exported" });
      }
    }
  }

  const cities = Array.isArray(root.cities) ? root.cities : [];
  for (const [index, value] of cities.entries()) {
    const city = asRecord(value);
    if (city && city.ownerPlayerId !== localPlayerId) {
      issues.push({ path: `$.cities[${index}]`, message: "city operations are local-player-only" });
    }
    const production = asRecord(city?.currentProduction);
    if (!production) {
      continue;
    }
    if (typeof production.type === "string" && /^-?\d+$/.test(production.type)) {
      issues.push({
        path: `$.cities[${index}].currentProduction.type`,
        message: "currentProduction.type must be a UNIT_*, BUILDING_*, DISTRICT_*, PROJECT_*, or UNKNOWN_PRODUCTION identifier, not a raw production hash"
      });
    }
    if (typeof production.name === "string" && /^-?\d+$/.test(production.name)) {
      issues.push({
        path: `$.cities[${index}].currentProduction.name`,
        message: "currentProduction.name must be localized text or UNKNOWN_PRODUCTION, not a raw production hash"
      });
    }
  }

  const visibleMap = asRecord(root.visibleMap);
  const tiles = Array.isArray(visibleMap?.tiles) ? visibleMap.tiles : [];
  const mapKnowledge = asRecord(asRecord(root.extensions)?.mapKnowledge);
  if (mapKnowledge) {
    const session = asRecord(root.session);
    if (mapKnowledge.sessionId !== session?.sessionId || mapKnowledge.localPlayerId !== localPlayerId) {
      issues.push({ path: "$.extensions.mapKnowledge", message: "map observations must belong to this player and load session" });
    }
    const current = new Map<string, ReturnType<typeof asRecord>>(tiles.map((t) => { const r = asRecord(t); return [`${r?.x},${r?.y}`, r] as const; }));
    const seen = new Set<string>();
    const records = Array.isArray(mapKnowledge.tiles) ? mapKnowledge.tiles : [];
    for (const [index, item] of records.entries()) {
      const row = asRecord(item);
      const key = `${row?.x},${row?.y}`;
      const tile = current.get(key);
      const at = `$.extensions.mapKnowledge.tiles[${index}]`;
      if (!tile || tile.revealed !== true || seen.has(key)) {
        issues.push({ path: at, message: "observation records must uniquely match exported revealed tiles" });
      }
      seen.add(key);
      const status = asRecord(row?.fieldStatus);
      if (tile?.visibleNow !== true && status && Object.keys(status).length > 0) {
        issues.push({ path: `${at}.fieldStatus`, message: "fog must not expose current field availability" });
      }
      for (const [field, state] of Object.entries(status ?? {})) {
        if (state === "empty" && tile?.[field] !== undefined) {
          issues.push({ path: `${at}.fieldStatus.${field}`, message: "empty field must not also carry a value" });
        }
      }
      const observation = asRecord(row?.lastObserved);
      if (!observation) continue;
      const facts = asRecord(observation.facts);
      if (tile?.visibleNow === true || facts?.x !== row?.x || facts?.y !== row?.y || facts?.visibleNow !== true || facts?.revealed !== true || facts?.visibility !== "visible-now") {
        issues.push({ path: `${at}.lastObserved`, message: "historical facts must describe an earlier visible observation of this fog tile" });
      }
      if (typeof observation.observedTurn !== "number" || observation.observedTurn > Number(session?.gameTurn)) {
        issues.push({ path: `${at}.lastObserved.observedTurn`, message: "observation cannot come from a future turn" });
      }
      if (typeof observation.observedAt === "string" && typeof root.exportedAt === "string" && Date.parse(observation.observedAt) > Date.parse(root.exportedAt)) {
        issues.push({ path: `${at}.lastObserved.observedAt`, message: "observation cannot be newer than the export" });
      }
      for (const [field, state] of Object.entries(asRecord(observation.fieldStatus) ?? {})) {
        if ((state === "empty" && facts?.[field] !== undefined) || (state === "known" && facts?.[field] === undefined)) {
          issues.push({path: `${at}.lastObserved.fieldStatus.${field}`,message: "historical field availability must match observed facts"});
        }
      }
      if (facts && "unitIds" in facts) issues.push({ path: `${at}.lastObserved.facts`, message: "unit state must not be carried into fog" });
      if (facts?.resourceAmount !== undefined && typeof facts?.resourceType !== "string") {
        issues.push({ path: `${at}.lastObserved.facts.resourceAmount`, message: "historical resource amount requires an identified type" });
      }
    }
  }
  for (const [index, value] of tiles.entries()) {
    const tile = asRecord(value);
    if (!tile) {
      continue;
    }
    if (tile.revealed !== true) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].revealed`,
        message: "snapshot must not include unrevealed tiles"
      });
    }
    if (Array.isArray(tile.unitIds) && tile.visibleNow !== true) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].unitIds`,
        message: "tiles with units must be currently visible"
      });
    }
    if (tile.visibleNow !== true) {
      // 0.2 conservatively exports only explored coordinates in fog. Terrain and
      // features can change in disasters; no current Plot-derived fact is safe.
      const allowed = new Set(["source", "visibility", "confidence", "x", "y", "revealed", "visibleNow"]);
      for (const key of Object.keys(tile)) {
        if (!allowed.has(key)) issues.push({ path: `$.visibleMap.tiles[${index}].${key}`, message: "fog tiles must not expose current Plot state" });
      }
    }
    if (tile.resourceAmount !== undefined && typeof tile.resourceType !== "string") {
      issues.push({ path: `$.visibleMap.tiles[${index}].resourceAmount`, message: "resource amount requires an identified visible resource type" });
    }
    if (tile.visibility !== (tile.visibleNow === true ? "visible-now" : "revealed")) {
      issues.push({ path: `$.visibleMap.tiles[${index}].visibility`, message: "tile visibility must match visibleNow" });
    }
    if (typeof tile.terrainType === "string" && /^-?\d+$/.test(tile.terrainType)) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].terrainType`,
        message: "terrainType must be a TERRAIN_* identifier, not a raw plot terrain index"
      });
    }
    if (typeof tile.featureType === "string" && /^-?\d+$/.test(tile.featureType)) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].featureType`,
        message: "featureType must be a FEATURE_* identifier, not a raw plot feature index"
      });
    }
    if (typeof tile.resourceType === "string" && /^-?\d+$/.test(tile.resourceType)) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].resourceType`,
        message: "resourceType must be a visible RESOURCE_* identifier, not a raw plot resource index"
      });
    }
  }

  for (const key of ["localPlayer", "techs", "civics", "government", "resources", "economy"]) {
    const value = asRecord(root[key]);
    if (value && value.visibility !== "own") issues.push({ path: `$.${key}.visibility`, message: "private modules must be own-player data" });
  }

  const metPlayers = asRecord(root.diplomacy);
  const diplomacyRows = Array.isArray(metPlayers?.metPlayers) ? metPlayers.metPlayers : [];
  for (const [index, value] of diplomacyRows.entries()) {
    const row = asRecord(value);
    if (!row) {
      continue;
    }
    if (row.visibility !== "public-known") {
      issues.push({
        path: `$.diplomacy.metPlayers[${index}].visibility`,
        message: "other-player diplomacy rows must be public-known"
      });
    }
  }

  return issues;
}

function walkForbiddenKeys(value: unknown, currentPath: string, issues: FairnessIssue[]): void {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkForbiddenKeys(item, `${currentPath}[${index}]`, issues));
    return;
  }

  const record = asRecord(value);
  if (!record) {
    return;
  }

  for (const [key, child] of Object.entries(record)) {
    const childPath = `${currentPath}.${key}`;
    if (forbiddenKeyPatterns.some((pattern) => pattern.test(key))) {
      issues.push({
        path: childPath,
        message: `forbidden multiplayer/private field key: ${key}`
      });
    }
    walkForbiddenKeys(child, childPath, issues);
  }
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : undefined;
}
