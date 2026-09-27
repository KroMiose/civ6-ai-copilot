import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export interface MapIcon {
  field: string;
  label: string;
  uri?: string;
  source?: string;
  sha256?: string;
}
export interface IconOptions {
  cacheDir?: string;
  network?: boolean;
  fetcher?: typeof fetch;
  timeoutMs?: number;
}
const fixed: Record<string, [string, string]> = {
  YIELD_FOOD: ["Civ6Food.png", "食物"],
  YIELD_PRODUCTION: ["Civ6Production.png", "生产"],
  YIELD_GOLD: ["Civ6Gold.png", "金币"],
  YIELD_SCIENCE: ["Civ6Science.png", "科技"],
  YIELD_CULTURE: ["Civ6Culture.png", "文化"],
  YIELD_FAITH: ["Civ6Faith.png", "信仰"],
  damage: ["Damage (Civ6).png", "已受伤害"],
  moves: ["Civ6Movement.png", "移动力"],
  range: ["Civ6Range.png", "射程"],
  charges: ["Build charges (Civ6).png", "建造次数"],
  UNIT_MAN_AT_ARMS: ["Man-At-Arms icon (Civ6).png", "披甲战士"],
  DISTRICT_THEATER: ["Theater Square (Civ6).png", "剧院广场"],
  DISTRICT_WONDER: ["Wonder (Civ6).png", "奇观"],
};
const civNames: Record<string, string> = {
  AMERICA: "American",
  ARABIA: "Arabian",
  AUSTRALIA: "Australian",
  AZTEC: "Aztec",
  BABYLON_STK: "Babylonian",
  BRAZIL: "Brazilian",
  BYZANTIUM: "Byzantine",
  CANADA: "Canadian",
  CHINA: "Chinese",
  CREE: "Cree",
  EGYPT: "Egyptian",
  ENGLAND: "English",
  ETHIOPIA: "Ethiopian",
  FRANCE: "French",
  GAUL: "Gallic",
  GEORGIA: "Georgian",
  GERMANY: "German",
  GRAN_COLOMBIA: "Gran Colombian",
  GREECE: "Greek",
  HUNGARY: "Hungarian",
  INCA: "Incan",
  INDIA: "Indian",
  INDONESIA: "Indonesian",
  JAPAN: "Japanese",
  KHMER: "Khmer",
  KONGO: "Kongolese",
  KOREA: "Korean",
  MACEDON: "Macedonian",
  MALI: "Malian",
  MAPUCHE: "Mapuche",
  MAORI: "Māori",
  MAYA: "Mayan",
  MONGOLIA: "Mongolian",
  NETHERLANDS: "Dutch",
  NORWAY: "Norwegian",
  NUBIA: "Nubian",
  OTTOMAN: "Ottoman",
  PERSIA: "Persian",
  PHOENICIA: "Phoenician",
  POLAND: "Polish",
  PORTUGAL: "Portuguese",
  ROME: "Roman",
  RUSSIA: "Russian",
  SCOTLAND: "Scottish",
  SCYTHIA: "Scythian",
  SPAIN: "Spanish",
  SUMERIA: "Sumerian",
  SWEDEN: "Swedish",
  VIETNAM: "Vietnamese",
  ZULU: "Zulu",
};
const names: Record<string, string> = {
  GRASS: "草原",
  PLAINS: "平原",
  DESERT: "沙漠",
  TUNDRA: "冻土",
  SNOW: "雪地",
  COAST: "海岸",
  OCEAN: "海洋",
  FOREST: "森林",
  JUNGLE: "雨林",
  MARSH: "沼泽",
  RICE: "水稻",
  WHEAT: "小麦",
  IRON: "铁",
  HORSES: "马",
  FISH: "鱼",
  COTTON: "棉花",
  INCENSE: "熏香",
  MAIZE: "玉米",
  CATTLE: "牛",
  STONE: "石头",
  BANANAS: "香蕉",
  DEER: "鹿",
  SHEEP: "羊",
  COPPER: "铜",
  COAL: "煤",
  OIL: "石油",
  NITER: "硝石",
  ALUMINUM: "铝",
  URANIUM: "铀",
  CRABS: "螃蟹",
  TURTLES: "海龟",
  WHALES: "鲸鱼",
  SALT: "盐",
  COFFEE: "咖啡",
  COCOA: "可可",
  SUGAR: "糖",
  SPICES: "香料",
  DYES: "染料",
  SILK: "丝绸",
  TEA: "茶叶",
  TOBACCO: "烟草",
  WINE: "葡萄酒",
  MARBLE: "大理石",
  MERCURY: "汞",
  JADE: "玉",
  PEARLS: "珍珠",
  DIAMONDS: "钻石",
  SILVER: "银",
  GOLD: "金",
  IVORY: "象牙",
  FURS: "毛皮",
  TRUFFLES: "松露",
  CITRUS: "柑橘",
  GYPSUM: "石膏",
  AMBER: "琥珀",
  FARM: "农场",
  MINE: "矿山",
  FISHING_BOATS: "渔船",
  PASTURE: "牧场",
  PLANTATION: "种植园",
  QUARRY: "采石场",
  LUMBER_MILL: "伐木场",
  CAMP: "营地",
  FORT: "堡垒",
  CITY_CENTER: "市中心",
  CAMPUS: "学院",
  HOLY_SITE: "圣地",
  COMMERCIAL_HUB: "商业中心",
  HARBOR: "港口",
  INDUSTRIAL_ZONE: "工业区",
  ENCAMPMENT: "军营",
  AQUEDUCT: "水渠",
  DAM: "堤坝",
  CANAL: "运河",
  ENTERTAINMENT_COMPLEX: "娱乐中心",
  NEIGHBORHOOD: "社区",
  SPACEPORT: "宇航中心",
  AERODROME: "航空港",
  PRESERVE: "保护区",
  GOVERNMENT: "市政广场",
  DIPLOMATIC_QUARTER: "外交区",
  ARCHER: "弓箭手",
  BUILDER: "建造者",
  SETTLER: "开拓者",
  WARRIOR: "勇士",
  SWORDSMAN: "剑客",
  HEAVY_CHARIOT: "重型战车",
  CROSSBOWMAN: "弩手",
  SCOUT: "侦察兵",
  TRADER: "商人",
  KNIGHT: "骑士",
  CATAPULT: "石弩",
  GALLEY: "桨帆船",
  QUADRIREME: "四段帆船",
  SLINGER: "投石兵",
  SPEARMAN: "枪兵",
  PIKEMAN: "长矛兵",
  MUSKETMAN: "火枪手",
  FRANCE: "法国",
  INDONESIA: "印度尼西亚",
  AMERICA: "美国",
  BRAZIL: "巴西",
  ETHIOPIA: "埃塞俄比亚",
  CHINA: "中国",
  ROME: "罗马",
  GREECE: "希腊",
  BABYLON_STK: "巴比伦",
  JAPAN: "日本",
  ENGLAND: "英国",
  GERMANY: "德国",
  RUSSIA: "俄罗斯",
  INDIA: "印度",
  ARABIA: "阿拉伯",
  EGYPT: "埃及",
  SUMERIA: "苏美尔",
  SCYTHIA: "斯基泰",
  NORWAY: "挪威",
  SPAIN: "西班牙",
  KONGO: "刚果",
  AZTEC: "阿兹特克",
  KOREA: "朝鲜",
  MONGOLIA: "蒙古",
  PORTUGAL: "葡萄牙",
};
export function iconDefinition(field: string): {
  title?: string;
  label: string;
} {
  if (fixed[field]) return { title: fixed[field][0], label: fixed[field][1] };
  const match = field.match(
    /^(RESOURCE|IMPROVEMENT|DISTRICT|UNIT|CIVILIZATION)_(.+)$/,
  );
  if (!match) return { label: field };
  const [, kind, raw] = match,
    id = raw!;
  const titleName =
    kind === "CIVILIZATION"
      ? civNames[id]
      : id
          .toLowerCase()
          .split("_")
          .map((x) => x[0]!.toUpperCase() + x.slice(1))
          .join(" ");
  return {
    title: titleName
      ? `${titleName}${kind === "UNIT" ? " icon" : ""} (Civ6).png`
      : undefined,
    label: names[id] ?? titleName ?? id,
  };
}
export function mapLabel(field: string | undefined): string {
  return field ? iconDefinition(field).label : "?";
}
const PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const validPng = (b: Buffer): boolean =>
  b.length >= 24 &&
  b.subarray(0, 8).equals(PNG) &&
  b.readUInt32BE(16) > 0 &&
  b.readUInt32BE(16) <= 1024 &&
  b.readUInt32BE(20) > 0 &&
  b.readUInt32BE(20) <= 1024;
const MAX_IMAGE_BYTES = 1024 * 1024;
async function boundedResponse(
  response: Response,
  limit: number,
): Promise<Buffer> {
  if (!response.ok || !response.body)
    throw new Error(`Icon HTTP ${response.status}`);
  const chunks: Uint8Array[] = [];
  let total = 0;
  const reader = response.body.getReader();
  try {
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      total += r.value.length;
      if (total > limit) throw new Error("Icon response exceeds size limit");
      chunks.push(r.value);
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  return Buffer.concat(chunks);
}

/** Fetch only public icon names; never send a snapshot, city name, or player data. */
export async function resolveMapIcons(
  fields: string[],
  options: IconOptions = {},
): Promise<Map<string, MapIcon>> {
  const cache =
    options.cacheDir ??
    process.env.CIV6_COPILOT_ICON_CACHE ??
    path.join(os.homedir(), ".cache", "civ6-ai-copilot", "icons");
  const fetcher = options.fetcher ?? fetch,
    output = new Map<string, MapIcon>(),
    pending: string[] = [];
  const safeFields = [...new Set(fields)].filter((x) =>
    /^[A-Za-z0-9_]+$/.test(x),
  );
  await mkdir(cache, { recursive: true });
  for (const field of safeFields) {
    const def = iconDefinition(field);
    output.set(field, { field, label: def.label });
    try {
      const b = await readFile(path.join(cache, `${field}.png`));
      if (b.length > MAX_IMAGE_BYTES || !validPng(b))
        throw new Error("invalid cached icon");
      const meta = JSON.parse(
        await readFile(path.join(cache, `${field}.json`), "utf8"),
      );
      const sha256 = createHash("sha256").update(b).digest("hex");
      if (meta.sha256 !== sha256) throw new Error("icon hash mismatch");
      output.set(field, {
        field,
        label: def.label,
        uri: `data:image/png;base64,${b.toString("base64")}`,
        source: meta.source,
        sha256,
      });
      continue;
    } catch {
      /* Cache miss; retain a deterministic labelled fallback. */
    }
    if (def.title) pending.push(field);
  }
  if (
    options.network === false ||
    process.env.CIV6_COPILOT_OFFLINE === "1" ||
    !pending.length
  )
    return output;
  const deadline = AbortSignal.timeout(options.timeoutMs ?? 15000);
  const resolved = new Map<string, string>();
  for (let start = 0; start < pending.length; start += 40) {
    const part = pending.slice(start, start + 40),
      titles = part.map((f) => `File:${iconDefinition(f).title}`);
    const q = new URLSearchParams({
      action: "query",
      titles: titles.join("|"),
      prop: "imageinfo",
      iiprop: "url",
      format: "json",
      redirects: "1",
    });
    try {
      const b = await boundedResponse(
        await fetcher(`https://civilization.fandom.com/api.php?${q}`, {
          signal: deadline,
        }),
        2 * MAX_IMAGE_BYTES,
      );
      const data = JSON.parse(b.toString("utf8"));
      const aliases = new Map<string, string>();
      for (const n of [
        ...(data.query?.normalized ?? []),
        ...(data.query?.redirects ?? []),
      ])
        aliases.set(n.from, n.to);
      for (const f of part) {
        let title = `File:${iconDefinition(f).title}`;
        for (let i = 0; i < 4 && aliases.has(title); i++)
          title = aliases.get(title)!;
        const page = Object.values(data.query?.pages ?? {}).find(
          (p: any) => p.title === title,
        ) as any;
        const url = page?.imageinfo?.[0]?.url;
        if (typeof url === "string") resolved.set(f, url);
      }
    } catch {
      /* Offline/failed API: maps still render from cached icons and fallbacks. */
    }
  }
  const jobs = [...resolved.entries()];
  let cursor = 0;
  await Promise.all(
    Array.from({ length: Math.min(4, jobs.length) }, async () => {
      while (cursor < jobs.length) {
        const [field, source] = jobs[cursor++]!;
        try {
          const u = new URL(source);
          if (
            u.protocol !== "https:" ||
            u.hostname !== "static.wikia.nocookie.net" ||
            !u.pathname.startsWith("/civilization/")
          )
            continue;
          u.pathname = u.pathname.replace(
            /\/revision\/.*$/,
            "/revision/latest/scale-to-width-down/96",
          );
          u.search = "?format=png";
          const response = await fetcher(u, {
            signal: deadline,
            redirect: "error",
          });
          const b = await boundedResponse(response, MAX_IMAGE_BYTES);
          if (!validPng(b)) continue;
          const sha256 = createHash("sha256").update(b).digest("hex");
          const stamp = `${process.pid}-${Date.now()}-${cursor}`;
          const target = path.join(cache, field);
          await writeFile(`${target}.${stamp}.tmp`, b);
          await rename(`${target}.${stamp}.tmp`, `${target}.png`);
          await writeFile(
            `${target}.${stamp}.json.tmp`,
            JSON.stringify({
              source,
              sha256,
              downloadedAt: new Date().toISOString(),
            }),
          );
          await rename(`${target}.${stamp}.json.tmp`, `${target}.json`);
          output.set(field, {
            field,
            label: iconDefinition(field).label,
            uri: `data:image/png;base64,${b.toString("base64")}`,
            source,
            sha256,
          });
        } catch {
          /* Missing assets are represented explicitly by fallback labels. */
        }
      }
    }),
  );
  return output;
}
