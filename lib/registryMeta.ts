export type RegistryMeta = {
  slug: string;
  title: string;
  listPath: string;
  detailPath: (id: string) => string;
  note?: string;
};

export const REGISTRY: Record<string, RegistryMeta> = {
  objects: {
    slug: "objects",
    title: "Об'єкти",
    listPath: "/cdb3/registerobjects/all",
    detailPath: (id) => `/cdb3/registerobject/one/${id}`,
  },
  assets: {
    slug: "assets",
    title: "Активи",
    listPath: "/cdb3/registerasset/all",
    detailPath: (id) => `/cdb3/registerasset/one/${id}`,
  },
  "assets-large": {
    slug: "assets-large",
    title: "Великі активи",
    listPath: "/cdb3/registerassetlarge/all",
    detailPath: (id) => `/cdb3/registerassetlarge/one/${id}`,
  },
  executions: {
    slug: "executions",
    title: "Виконання",
    listPath: "/cdb3/registerexecution/all",
    detailPath: (id) => `/cdb3/registerexecution/one/${id}`,
  },
  "executions-large": {
    slug: "executions-large",
    title: "Великі виконання",
    listPath: "/cdb3/registerexecutionlarge/all",
    detailPath: (id) => `/cdb3/registerexecutionlarge/one/${id}`,
  },
  announcements: {
    slug: "announcements",
    title: "Оголошення",
    listPath: "/cdb3/jobber/announcements/all",
    detailPath: (id) => `/cdb3/jobber/announcements/one/${id}`,
  },
  "announcements-large": {
    slug: "announcements-large",
    title: "Великі оголошення",
    listPath: "/cdb3/jobber/announcementslarge/all",
    detailPath: (id) => `/cdb3/jobber/announcementslarge/one/${id}`,
  },
  improvements: {
    slug: "improvements",
    title: "Поліпшення",
    listPath: "/cdb3/jobber/improvements_announcements/all",
    detailPath: (id) => `/cdb3/jobber/improvements_announcements/one/${id}`,
  },
  compensations: {
    slug: "compensations",
    title: "Компенсації",
    listPath: "/cdb3/jobber/compensation_announcements/all",
    detailPath: (id) => `/cdb3/jobber/compensation_announcements/one/${id}`,
  },
  redemptions: {
    slug: "redemptions",
    title: "Редемпції",
    listPath: "/cdb3/jobber/redemptions/all",
    detailPath: (id) => `/cdb3/jobber/redemptions/one/${id}`,
  },
  "redemptions-large": {
    slug: "redemptions-large",
    title: "Великі редемпції",
    listPath: "/cdb3/jobber/redemptionslarge/all",
    detailPath: (id) => `/cdb3/jobber/redemptionslarge/one/${id}`,
  },
  sanctioned: {
    slug: "sanctioned",
    title: "Санкційні активи",
    // Публічного списку в бекенді немає; сторінка покаже пояснення.
    listPath: "",
    detailPath: (id) => `/cdb3/jobber/chains/one/${id}`,
    note: "Публічний список санкційних активів недоступний; відкрийте картку за прямим посиланням.",
  },
};

export const REGISTRY_LIST = Object.values(REGISTRY);

// Старі шляхи SPA → нові чисті slug-и.
export const OLD_TYPE_MAP: Record<string, string> = {
  "registry/objects": "objects",
  "registry/asset": "assets",
  "registry/assetlarge": "assets-large",
  "registry/execution": "executions",
  "registry/executionlarge": "executions-large",
  "jobber/announcement": "announcements",
  "jobber/announcementlarge": "announcements-large",
  "jobber/improvements_announcements": "improvements",
  "jobber/compensation_announcements": "compensations",
  "jobber/redemption": "redemptions",
  "jobber/redemptionlarge": "redemptions-large",
  "jobber/sanctioned": "sanctioned",
};

export function nameOf(value: any): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.uk_UA || value.en_US || "";
}

export function itemId(item: any): string {
  // Registry objects (Postgres) expose numeric `ID` plus `objectid`/`registryObjectId`;
  // the detail endpoint expects objectid or RGL... — never the numeric row id.
  const candidates = [
    item?.objectid,
    item?.registryObjectId,
    item?._id,
    item?.id,
    item?.ID,
  ];
  for (const value of candidates) {
    if (typeof value === "string" && value.length > 0) return value;
  }
  return "";
}

export function itemTitle(item: any): string {
  return (
    nameOf(item?.title) ||
    nameOf(item?.description) ||
    nameOf(item?.name) ||
    item?.objectTitle ||
    item?.objectAddress ||
    itemId(item) ||
    "Без назви"
  );
}
