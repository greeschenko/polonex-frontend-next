import React from "react";
import Head from "next/head";
import { GetServerSideProps } from "next";
import { apiGet, ProcedureDetail } from "../../lib/api";
import { nameOf } from "../../lib/registryMeta";
import ViewOne from "../../src/legacy/auction/ViewOne.js";
import SiteLayoutSSR from "../../src/SiteLayoutSSR";
import { getSessionConfig, UserConfig } from "../../lib/session";

const noop = () => undefined;

type Props = {
  id: string;
  item: ProcedureDetail | null;
  config: UserConfig;
  error?: string;
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const id = String(ctx.params?.id || "");
  const config = await getSessionConfig(ctx);
  try {
    const res = await apiGet<ProcedureDetail>(`/cdb3/procedures/${id}`, undefined, 60);
    return { props: { id, item: res.data || null, config } };
  } catch (error) {
    return {
      props: {
        id,
        item: null,
        config,
        error: error instanceof Error ? error.message : "API error",
      },
    };
  }
};

export default function AuctionDetail({ id, item, config, error }: Props) {
  const title = item ? nameOf(item.title) || item.auctionId || id : "Аукціон";
  const description = item
    ? nameOf(item.description) ||
      `Аукціон ${item.auctionId || id} на товарній біржі Polonex.`
    : "Аукціон ProZorro на товарній біржі Polonex.";

  return (
    <>
      <Head>
        <title>{title} — Polonex</title>
        <meta name="description" content={description.slice(0, 300)} />
        <link rel="canonical" href={`https://polonex.com.ua/auctions/${id}`} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description.slice(0, 300)} />
        <meta property="og:url" content={`https://polonex.com.ua/auctions/${id}`} />
      </Head>
      <SiteLayoutSSR config={config}>
        {item ? (
          <ViewOne
            id={id}
            initialData={item}
            config={config}
            setPage={noop}
            setOpenLoader={noop}
            setDataForEdit={noop}
          />
        ) : (
          <div style={{ padding: 32 }}>
            <h1>Аукціон не знайдено</h1>
            {error && <p style={{ color: "crimson" }}>{error}</p>}
            <a href="/auctions">← До списку аукціонів</a>
          </div>
        )}
      </SiteLayoutSSR>
    </>
  );
}
