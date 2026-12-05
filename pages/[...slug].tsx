import dynamic from "next/dynamic";
import Head from "next/head";
import { GetServerSideProps } from "next";
import { OLD_TYPE_MAP } from "../lib/registryMeta";

// CSR catch-all: усе, крім SEO-маршрутів, рендериться лише на клієнті.
const LegacyApp = dynamic(() => import("../src/LegacyApp"), {
  ssr: false,
});

type Redirect = { destination: string; statusCode: number };

function legacyRedirect(path: string): Redirect | null {
  const parts = path.split("/").filter(Boolean);

  // /site/cdb3/landing -> /
  if (parts.length === 3 && parts[0] === "site" && parts[1] === "cdb3" && parts[2] === "landing") {
    return { destination: "/", statusCode: 301 };
  }

  // /site/cdb3/auctions -> /auctions
  if (parts.length === 3 && parts[0] === "site" && parts[1] === "cdb3" && parts[2] === "auctions") {
    return { destination: "/auctions", statusCode: 301 };
  }

  // /site/cdb3/<24hex> -> /auctions/<id>
  if (
    parts.length === 3 &&
    parts[0] === "site" &&
    parts[1] === "cdb3" &&
    /^[a-f0-9]{24}$/.test(parts[2])
  ) {
    return { destination: `/auctions/${parts[2]}`, statusCode: 301 };
  }

  // /site/cdb3/registry/<old>/<id> or /site/cdb3/jobber/<old>/<id>
  if (
    parts.length === 5 &&
    parts[0] === "site" &&
    parts[1] === "cdb3" &&
    (parts[2] === "registry" || parts[2] === "jobber")
  ) {
    const key = `${parts[2]}/${parts[3]}`;
    const newType = OLD_TYPE_MAP[key];
    if (newType) {
      return {
        destination: `/registry/${newType}/${parts[4]}`,
        statusCode: 301,
      };
    }
  }

  return null;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const slug = ctx.params?.slug;
  const path = Array.isArray(slug) ? slug.join("/") : String(slug || "");
  const redirect = legacyRedirect(path);
  if (redirect) {
    return { redirect };
  }
  return { props: {} };
};

export default function CatchAll() {
  return (
    <>
      <Head>
        <title>Прозоро продажі, тендери та закупівлі — товарна біржа Polonex</title>
        <meta
          name="description"
          content="Аукціони ProZorro: продаж, оренда та приватизація майна. Товарна біржа «Електронні торгові системи» (Polonex)."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <LegacyApp />
    </>
  );
}
