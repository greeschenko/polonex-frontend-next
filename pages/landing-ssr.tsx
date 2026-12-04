import React from "react";
import { GetServerSideProps } from "next";
import NewLanding from "../src/legacy/landing/NewMain.js";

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

export default function LandingSsr({ renderedAt }: Props) {
  return (
    <div data-ssr="1" data-rendered-at={renderedAt}>
      <NewLanding
        config={guestConfig}
        setPage={() => undefined}
        setOpenLoader={() => undefined}
      />
    </div>
  );
}
