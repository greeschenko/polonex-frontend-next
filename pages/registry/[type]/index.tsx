import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { Button, Container, Paper, Typography } from "@material-ui/core";
import { apiGet } from "../../../lib/api";
import {
  REGISTRY,
  REGISTRY_LIST,
  itemId,
  itemTitle,
} from "../../../lib/registryMeta";
import SiteLayoutSSR from "../../../src/SiteLayoutSSR";
import { getSessionConfig, UserConfig } from "../../../lib/session";

const PAGE_SIZE = 20;

type Props = {
  slug: string;
  title: string;
  note?: string;
  items: any[];
  count: number;
  page: number;
  config: UserConfig;
  error?: string;
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const slug = String(ctx.params?.type || "");
  const meta = REGISTRY[slug];
  if (!meta) return { notFound: true };

  const page = Math.max(1, parseInt(String(ctx.query.page || "1"), 10) || 1);
  const config = await getSessionConfig(ctx);

  if (!meta.listPath) {
    return {
      props: {
        slug,
        title: meta.title,
        note: meta.note,
        items: [],
        count: 0,
        page,
        config,
      },
    };
  }

  try {
    const res = await apiGet<any[]>(meta.listPath, {
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
      sort: "-date",
      user: "0",
    });
    return {
      props: {
        slug,
        title: meta.title,
        items: res.data || [],
        count: res.count || 0,
        page,
        config,
      },
    };
  } catch (error) {
    return {
      props: {
        slug,
        title: meta.title,
        items: [],
        count: 0,
        page,
        config,
        error: error instanceof Error ? error.message : "API error",
      },
    };
  }
};

export default function RegistryListPage({
  slug,
  title,
  note,
  items,
  count,
  page,
  config,
  error,
}: Props) {
  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
  return (
    <>
      <Head>
        <title>{title} — реєстр Polonex</title>
        <meta
          name="description"
          content={`${title}: публічний реєстр сутностей ProZorro на товарній біржі Polonex.`}
        />
        <link rel="canonical" href={`https://polonex.com.ua/registry/${slug}`} />
      </Head>
      <SiteLayoutSSR config={config}>
        <Container maxWidth="lg" style={{ paddingTop: 24, paddingBottom: 48 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            {title}
          </Typography>
          <Typography color="textSecondary" gutterBottom>
            Знайдено: {count}. Сторінка {page} з {totalPages}.
          </Typography>
          {note && <Typography color="textSecondary">{note}</Typography>}
          {error && <Typography color="error">{error}</Typography>}

          {items.map((item, index) => {
            const id = itemId(item);
            return (
              <Paper key={id || index} style={{ padding: 16, marginBottom: 12 }}>
                <Typography variant="h6" component="h2">
                  {itemTitle(item)}
                </Typography>
                <Typography color="textSecondary" variant="body2">
                  ID: {id}
                  {item.status ? ` · статус: ${item.status}` : ""}
                  {item.dateModified ? ` · змінено: ${item.dateModified}` : ""}
                </Typography>
                {id && (
                  <Link href={`/registry/${slug}/${id}`}>Детальніше →</Link>
                )}
              </Paper>
            );
          })}

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            {page > 1 && (
              <Link href={`/registry/${slug}?page=${page - 1}`} passHref>
                <Button variant="outlined">← Попередня</Button>
              </Link>
            )}
            {page < totalPages && (
              <Link href={`/registry/${slug}?page=${page + 1}`} passHref>
                <Button variant="outlined">Наступна →</Button>
              </Link>
            )}
          </div>
          <div style={{ marginTop: 16 }}>
            <Link href="/registry">← Усі реєстри</Link>
          </div>
        </Container>
      </SiteLayoutSSR>
    </>
  );
}
