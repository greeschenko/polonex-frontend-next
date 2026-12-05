import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { Button, Container, Typography } from "@material-ui/core";
import { apiGet, ProcedureListItem } from "../../lib/api";
import { getSessionConfig, UserConfig } from "../../lib/session";
import AuctionCardSSR from "../../src/AuctionCardSSR";
import SiteLayoutSSR from "../../src/SiteLayoutSSR";

const PAGE_SIZE = 20;

type Props = {
  items: ProcedureListItem[];
  count: number;
  page: number;
  config: UserConfig;
  error?: string;
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const page = Math.max(1, parseInt(String(ctx.query.page || "1"), 10) || 1);
  const config = await getSessionConfig(ctx);
  try {
    const res = await apiGet<ProcedureListItem[]>("/cdb3/procedures", {
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
      sort: "-date",
    });
    return {
      props: {
        items: res.data || [],
        count: res.count || 0,
        page,
        config,
      },
    };
  } catch (error) {
    return {
      props: {
        items: [],
        count: 0,
        page,
        config,
        error: error instanceof Error ? error.message : "API error",
      },
    };
  }
};

export default function AuctionsPage({ items, count, page, config, error }: Props) {
  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  return (
    <>
      <Head>
        <title>Аукціони ProZorro — Polonex</title>
        <meta
          name="description"
          content="Перелік аукціонів ProZorro: продаж, оренда та приватизація майна. Товарна біржа Polonex."
        />
        <link rel="canonical" href="https://polonex.com.ua/auctions" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Аукціони ProZorro — Polonex" />
        <meta
          property="og:description"
          content="Перелік аукціонів ProZorro: продаж, оренда та приватизація майна."
        />
        <meta property="og:url" content="https://polonex.com.ua/auctions" />
      </Head>

      <SiteLayoutSSR config={config}>
      <Container maxWidth="lg" style={{ paddingTop: 24, paddingBottom: 48 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Аукціони
        </Typography>
        <Typography color="textSecondary" gutterBottom>
          Знайдено: {count}. Сторінка {page} з {totalPages}.
        </Typography>

        {error && (
          <Typography color="error" gutterBottom>
            Не вдалося завантажити список: {error}
          </Typography>
        )}

        {items.map((item, index) => (
          <div key={item.id} style={{ marginBottom: 16 }}>
            <AuctionCardSSR data={items} index={index} config={config} />
            <Link href={`/auctions/${item.id}`} passHref>
              <Button size="small" color="primary">
                Детальніше
              </Button>
            </Link>
          </div>
        ))}

        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          {page > 1 && (
            <Link href={`/auctions?page=${page - 1}`} passHref>
              <Button variant="outlined">← Попередня</Button>
            </Link>
          )}
          {page < totalPages && (
            <Link href={`/auctions?page=${page + 1}`} passHref>
              <Button variant="outlined">Наступна →</Button>
            </Link>
          )}
        </div>
      </Container>
      </SiteLayoutSSR>
    </>
  );
}
