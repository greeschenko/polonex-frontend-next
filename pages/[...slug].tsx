import dynamic from "next/dynamic";

// CSR catch-all: усе, крім SEO-маршрутів, рендериться лише на клієнті.
// LegacyApp повторює bootstrap із старого index.js і рендерить наявний App.
const LegacyApp = dynamic(() => import("../src/LegacyApp"), {
  ssr: false,
});

export default function CatchAll() {
  return <LegacyApp />;
}
