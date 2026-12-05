import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { Container, Typography } from "@material-ui/core";
import { apiGet } from "../../../lib/api";
import { REGISTRY, itemTitle, nameOf } from "../../../lib/registryMeta";
import { RegistryEntityView } from "../../../lib/registryComponents";
import SiteLayoutSSR from "../../../src/SiteLayoutSSR";
import { getSessionConfig, UserConfig } from "../../../lib/session";

type Props = {
  slug: string;
  title: string;
  id: string;
  item: any;
  config: UserConfig;
  error?: string;
};

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const slug = String(ctx.params?.type || "");
  const id = String(ctx.params?.id || "");
  const meta = REGISTRY[slug];
  if (!meta) return { notFound: true };
  const config = await getSessionConfig(ctx);

  try {
    const res = await apiGet<any>(meta.detailPath(id), undefined, 60);
    return { props: { slug, title: meta.title, id, item: res.data || null, config } };
  } catch (error) {
    return {
      props: {
        slug,
        title: meta.title,
        id,
        item: null,
        config,
        error: error instanceof Error ? error.message : "API error",
      },
    };
  }
};

export default function RegistryDetail({ slug, title, id, item, config, error }: Props) {
  const pageTitle = item ? itemTitle(item) : title;
  const description =
    nameOf(item?.description) ||
    nameOf(item?.title) ||
    `${title} ${id} на товарній біржі Polonex.`;
  const canonical = `https://polonex.com.ua/registry/${slug}/${id}`;

  return (
    <>
      <Head>
        <title>{pageTitle} — Polonex</title>
        <meta name="description" content={description.slice(0, 300)} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description.slice(0, 300)} />
        <meta property="og:url" content={canonical} />
      </Head>
      <SiteLayoutSSR config={config}>
        {item ? (
          <RegistryEntityView slug={slug} id={id} initialData={item} config={config} />
        ) : (
          <Container maxWidth="md" style={{ paddingTop: 32 }}>
            <Typography variant="h5" component="h1" gutterBottom>
              Запис не знайдено
            </Typography>
            {error && <Typography color="error">{error}</Typography>}
            <Link href={`/registry/${slug}`}>← До списку</Link>
          </Container>
        )}
      </SiteLayoutSSR>
    </>
  );
}
