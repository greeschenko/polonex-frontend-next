import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import { Container, Paper, Typography } from "@material-ui/core";
import { REGISTRY_LIST } from "../../lib/registryMeta";
import SiteLayoutSSR from "../../src/SiteLayoutSSR";
import { getSessionConfig, UserConfig } from "../../lib/session";

type Props = { config: UserConfig };

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const config = await getSessionConfig(ctx);
  return { props: { config } };
};

export default function RegistryHub({ config }: Props) {
  return (
    <>
      <Head>
        <title>Реєстр — Polonex</title>
        <meta
          name="description"
          content="Реєстр об'єктів, активів, оголошень, редемпцій та інших сутностей ProZorro на товарній біржі Polonex."
        />
        <link rel="canonical" href="https://polonex.com.ua/registry" />
      </Head>
      <SiteLayoutSSR config={config}>
        <Container maxWidth="md" style={{ paddingTop: 24, paddingBottom: 48 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Реєстр
          </Typography>
          <Typography color="textSecondary" paragraph>
            Публічні реєстри сутностей ProZorro.
          </Typography>
          {REGISTRY_LIST.map((entity) => (
            <Paper key={entity.slug} style={{ padding: 16, marginBottom: 12 }}>
              <Link href={`/registry/${entity.slug}`}>
                <Typography variant="h6" component="h2">
                  {entity.title}
                </Typography>
              </Link>
              {entity.note && (
                <Typography color="textSecondary" variant="body2">
                  {entity.note}
                </Typography>
              )}
            </Paper>
          ))}
        </Container>
      </SiteLayoutSSR>
    </>
  );
}
