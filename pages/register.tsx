import React from "react";
import dynamic from "next/dynamic";
import Head from "next/head";
import { GetServerSideProps } from "next";
import SiteLayoutSSR from "../src/SiteLayoutSSR";
import { getSessionConfig, UserConfig } from "../lib/session";

const RegisterSectionClient = dynamic(() => import("../src/RegisterSectionClient"), {
  ssr: false,
});

type Props = { config: UserConfig; section: string };

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const config = await getSessionConfig(ctx);
  const section = String(ctx.query.section || "register");
  return { props: { config, section } };
};

export default function RegisterPage({ config, section }: Props) {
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
        <RegisterSectionClient config={config} section={section} />
      </SiteLayoutSSR>
    </>
  );
}
