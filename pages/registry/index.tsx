import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { Container, Paper, Typography } from "@material-ui/core";
import { apiGet } from "../../lib/api";

const PAGE_SIZE = 20;

type RegistryItem = Record<string, any>;

type Props = {
  items: RegistryItem[];
  count: number;
  error?: string;
};

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  try {
    const res = await apiGet<RegistryItem[]>("/cdb3/registerobjects/all", {
      limit: PAGE_SIZE,
      offset: 0,
      sort: "-date",
    });
    return { props: { items: res.data || [], count: res.count || 0 } };
  } catch (error) {
    return {
      props: {
        items: [],
        count: 0,
        error: error instanceof Error ? error.message : "API error",
      },
    };
  }
};

function titleOf(item: RegistryItem): string {
  const title = item.title || item.name || item.description;
  if (!title) return item.id || "Об'єкт";
  if (typeof title === "string") return title;
  return title.uk_UA || title.en_US || item.id || "Об'єкт";
}

export default function RegistryPage({ items, count, error }: Props) {
  return (
    <>
      <Head>
        <title>Реєстр об'єктів — Polonex</title>
        <meta
          name="description"
          content="Реєстр об'єктів та активів ProZorro на товарній біржі Polonex."
        />
        <link rel="canonical" href="https://polonex.com.ua/registry" />
      </Head>
      <Container maxWidth="lg" style={{ paddingTop: 24, paddingBottom: 48 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Реєстр об'єктів
        </Typography>
        <Typography color="textSecondary" gutterBottom>
          Знайдено: {count}
        </Typography>
        {error && <Typography color="error">{error}</Typography>}
        {items.map((item, index) => (
          <Paper key={item.id || index} style={{ padding: 16, marginBottom: 12 }}>
            <Typography variant="h6" component="h2">
              {titleOf(item)}
            </Typography>
            <Typography color="textSecondary">{item.id}</Typography>
            {item.id && (
              <Link href={`/registry/objects/${item.id}`}>Детальніше →</Link>
            )}
          </Paper>
        ))}
      </Container>
    </>
  );
}
