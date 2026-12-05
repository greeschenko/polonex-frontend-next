import React from "react";
import Footer from "./legacy/landing/Footer.js";
import SiteHeader from "./SiteHeader";
import { guestConfig } from "../lib/guestConfig";
import { UserConfig } from "../lib/session";

type Props = {
  children: React.ReactNode;
  config?: UserConfig;
  isMobile?: boolean;
};

// Нативний SSR-layout: Next-хедер (реальні посилання, сесія) + legacy footer.
export default function SiteLayoutSSR({
  children,
  config = guestConfig,
  isMobile = false,
}: Props) {
  return (
    <>
      <SiteHeader config={config} />
      {children}
      <Footer isMobile={isMobile} />
    </>
  );
}
