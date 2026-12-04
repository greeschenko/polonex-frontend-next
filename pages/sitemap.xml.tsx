import { GetServerSideProps } from "next";
import { apiGet, ProcedureListItem } from "../lib/api";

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
  let auctions: ProcedureListItem[] = [];
  try {
    const data = await apiGet<ProcedureListItem[]>(
      "/cdb3/procedures",
      { limit: 1000, offset: 0, sort: "-date" },
      300
    );
    auctions = data.data || [];
  } catch {
    auctions = [];
  }

  const urls = [
    `${BASE}/`,
    `${BASE}/auctions`,
    `${BASE}/registry`,
    ...auctions.map((a) => `${BASE}/auctions/${a.id}`),
  ];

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
