import React from "react";
import dynamic from "next/dynamic";
import Head from "next/head";
import { GetServerSideProps } from "next";
import SiteLayoutSSR from "../src/SiteLayoutSSR";
import { getSessionConfig, UserConfig } from "../lib/session";

const RegisterClient = dynamic(() => import("../src/RegisterClient"), {
  ssr: false,
});

type Props = { config: UserConfig };

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const config = await getSessionConfig(ctx);
  return { props: { config } };
};

export default function RegisterPage({ config }: Props) {
  return (
    <>
      <Head>
        <title>Реєстри — Polonex</title>
        <meta
          name="description"
          content="Реєстри об'єктів, активів та інших сутностей ProZorro на товарній біржі Polonex."
        />
      </Head>
      <SiteLayoutSSR config={config}>
        <RegisterClient config={config} />
      </SiteLayoutSSR>
    </>
  );
}
