import { GetServerSideProps } from "next";
import { apiGet, ProcedureListItem } from "../lib/api";
import { REGISTRY_LIST, itemId } from "../lib/registryMeta";

const BASE = "https://polonex.com.ua";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const urls: string[] = [`${BASE}/`, `${BASE}/auctions`, `${BASE}/registry`];

  // Auctions
  try {
    const data = await apiGet<ProcedureListItem[]>(
      "/cdb3/procedures",
      { limit: 1000, offset: 0, sort: "-date" },
      300
    );
    (data.data || []).forEach((a) => urls.push(`${BASE}/auctions/${a.id}`));
  } catch {
    // keep base URLs
  }

  // Registry lists and details
  for (const entity of REGISTRY_LIST) {
    urls.push(`${BASE}/registry/${entity.slug}`);
    if (!entity.listPath) continue;
    try {
      const data = await apiGet<any[]>(
        entity.listPath,
        { limit: 1000, offset: 0, sort: "-date", user: "0" },
        300
      );
      (data.data || []).forEach((item) => {
        const id = itemId(item);
        if (id) urls.push(`${BASE}/registry/${entity.slug}/${id}`);
      });
    } catch {
      // skip this entity
    }
  }

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (url) =>
          `  <url><loc>${escapeXml(url)}</loc><changefreq>daily</changefreq></url>`
      )
      .join("\n") +
    `\n</urlset>\n`;

  res.setHeader("Content-Type", "application/xml");
  res.write(body);
  res.end();

  return { props: {} };
};

export default function Sitemap() {
  return null;
}
