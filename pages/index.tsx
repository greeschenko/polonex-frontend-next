import React from "react";
import { GetServerSideProps } from "next";
import Head from "next/head";
import NewLanding from "../src/legacy/landing/NewMain.js";
import SiteLayoutSSR from "../src/SiteLayoutSSR";
import { getSessionConfig, UserConfig } from "../lib/session";
import { setPageAdapter } from "../src/navigation";

type Props = { renderedAt: string; config: UserConfig };

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const config = await getSessionConfig(ctx);
  return {
    props: {
      renderedAt: new Date().toISOString(),
      config,
    },
  };
};

export default function Home({ renderedAt, config }: Props) {
  return (
    <>
      <Head>
        <title>
          Прозоро продажі, тендери та закупівлі — товарна біржа Polonex
        </title>
        <meta
          name="description"
          content="Аукціони ProZorro: продаж, оренда та приватизація майна. Товарна біржа «Електронні торгові системи» (Polonex)."
        />
        <link rel="canonical" href="https://polonex.com.ua/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="POLONEX" />
        <meta property="og:title" content="Прозоро продажі, тендери та закупівлі — Polonex" />
        <meta
          property="og:description"
          content="Аукціони ProZorro: продаж, оренда та приватизація майна."
        />
        <meta property="og:url" content="https://polonex.com.ua/" />
        <meta property="og:locale" content="uk_UA" />
      </Head>
      <SiteLayoutSSR config={config}>
        <div data-ssr="1" data-rendered-at={renderedAt}>
          <NewLanding
            config={config}
            setPage={setPageAdapter}
            setOpenLoader={() => undefined}
          />
        </div>
      </SiteLayoutSSR>
    </>
  );
}
