import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { Container, Paper, Typography } from "@material-ui/core";
import { apiGet } from "../../../lib/api";

type Props = { item: Record<string, any> | null; error?: string };

function nameOf(value: any): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.uk_UA || value.en_US || "";
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const id = String(ctx.params?.id || "");
  try {
    const res = await apiGet<Record<string, any>>(
      `/cdb3/registerobject/one/${id}`,
      undefined,
      60
    );
    return { props: { item: res.data || null } };
  } catch (error) {
    return {
      props: {
        item: null,
        error: error instanceof Error ? error.message : "API error",
      },
    };
  }
};

export default function RegistryObject({ item, error }: Props) {
  if (!item) {
    return (
      <Container maxWidth="md" style={{ paddingTop: 32 }}>
        <Typography variant="h5" component="h1" gutterBottom>
          Об'єкт не знайдено
        </Typography>
        {error && <Typography color="error">{error}</Typography>}
        <Link href="/registry">← До реєстру</Link>
      </Container>
    );
  }

  const title =
    nameOf(item.title) || nameOf(item.name) || item.id || "Об'єкт реєстру";
  const description =
    nameOf(item.description) || `Об'єкт реєстру ${item.id} на Polonex.`;
  const canonical = `https://polonex.com.ua/registry/objects/${item.id}`;

  return (
    <>
      <Head>
        <title>{title} — Polonex</title>
        <meta name="description" content={description.slice(0, 300)} />
        <link rel="canonical" href={canonical} />
      </Head>
      <Container maxWidth="md" style={{ paddingTop: 24, paddingBottom: 48 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {title}
        </Typography>
        <Typography color="textSecondary" gutterBottom>
          {item.id}
        </Typography>
        <Paper style={{ padding: 16, marginTop: 16 }}>
          <Typography paragraph>{description}</Typography>
        </Paper>
        <div style={{ marginTop: 24 }}>
          <Link href="/registry">← До реєстру</Link>
        </div>
      </Container>
    </>
  );
}
