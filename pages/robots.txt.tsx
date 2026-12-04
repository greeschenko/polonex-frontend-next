import { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader("Content-Type", "text/plain");
  res.write(
    [
      "User-agent: *",
      "Allow: /",
      "Disallow: /site/",
      "Disallow: /prozorrosale/",
      "Disallow: /loger/",
      "Disallow: /pages/",
      "",
      "Sitemap: https://polonex.com.ua/sitemap.xml",
      "",
    ].join("\n")
  );
  res.end();
  return { props: {} };
};

export default function Robots() {
  return null;
}
