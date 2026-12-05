import React from "react";
import { GetServerSideProps } from "next";
import Head from "next/head";
import NewLanding from "../src/legacy/landing/NewMain.js";
import SiteLayoutSSR from "../src/SiteLayoutSSR";

type Props = { renderedAt: string };

export const getServerSideProps: GetServerSideProps<Props> = async () => ({
  props: { renderedAt: new Date().toISOString() },
});

const guestConfig = {
  PROISTEST: false,
  PRODOCURL: "https://procedure.prozorro.sale",
  PROAUCTURL: "https://auction.prozorro.sale",
  PROUSERID: "",
  PROUSEREMAIL: "",
  PROUSERROLE: "guest",
  PROUSERTOCKEN: "",
  PROUSERINFO: "",
  PROUSERCRYPTINFO: "",
  PROUSERREGISTERPERMISIONS: "",
  PROUSERPERMISIONS: "",
  PROUSERWORKGROUP: "",
  PROUSERISAGENT: "",
  PROUSEROTHERINFO: "",
};

export default function Home({ renderedAt }: Props) {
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
      <SiteLayoutSSR>
        <div data-ssr="1" data-rendered-at={renderedAt}>
          <NewLanding
            config={guestConfig}
            setPage={() => undefined}
            setOpenLoader={() => undefined}
          />
        </div>
      </SiteLayoutSSR>
    </>
  );
}
