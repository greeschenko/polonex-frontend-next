import React from "react";
import MainMenu from "./legacy/landing/MainMenu.js";
import Footer from "./legacy/landing/Footer.js";
import { guestConfig } from "../lib/guestConfig";

const noop = () => undefined;

type Props = {
  children: React.ReactNode;
  isMobile?: boolean;
};

// Повний layout як у SPA: хедер (MainMenu) + контент + футер.
// MainMenu/Footer не використовують window під час рендеру, тому безпечні для SSR.
export default function SiteLayoutSSR({ children, isMobile = false }: Props) {
  return (
    <>
      <MainMenu config={guestConfig} setPage={noop} setIsGuest={noop} />
      {children}
      <Footer isMobile={isMobile} />
    </>
  );
}
