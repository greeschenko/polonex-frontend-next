import React from "react";
import Head from "next/head";
import Link from "next/link";
import { GetServerSideProps } from "next";
import {
  Container,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography,
} from "@material-ui/core";
import { apiGet, ProcedureDetail } from "../../lib/api";

type Props = {
  item: ProcedureDetail | null;
  error?: string;
};

function nameOf(value: any): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.uk_UA || value.en_US || "";
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const id = String(ctx.params?.id || "");
  try {
    const res = await apiGet<ProcedureDetail>(`/cdb3/procedures/${id}`, undefined, 60);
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

export default function AuctionDetail({ item, error }: Props) {
  if (!item) {
    return (
      <Container maxWidth="md" style={{ paddingTop: 32 }}>
        <Typography variant="h5" component="h1" gutterBottom>
          Аукціон не знайдено
        </Typography>
        {error && <Typography color="error">{error}</Typography>}
        <Link href="/auctions">← До списку аукціонів</Link>
      </Container>
    );
  }

  const title = nameOf(item.title) || item.auctionId || item.id;
  const description =
    nameOf(item.description) ||
    `Аукціон ${item.auctionId} на товарній біржі Polonex.`;
  const canonical = `https://polonex.com.ua/auctions/${item.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    description,
    sku: item.auctionId,
    offers: {
      "@type": "Offer",
      price: item.price_primary || "0",
      priceCurrency: "UAH",
      url: canonical,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <Head>
        <title>{title} — Polonex</title>
        <meta name="description" content={description.slice(0, 300)} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description.slice(0, 300)} />
        <meta property="og:url" content={canonical} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <Container maxWidth="md" style={{ paddingTop: 24, paddingBottom: 48 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {title}
        </Typography>
        <Typography color="textSecondary" gutterBottom>
          {item.auctionId}
        </Typography>
        <Paper style={{ padding: 16, marginTop: 16 }}>
          <Table size="small">
            <TableBody>
              <TableRow>
                <TableCell>Статус</TableCell>
                <TableCell>{item.status}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Початкова ціна</TableCell>
                <TableCell>{item.price_primary} грн</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Дата аукціону</TableCell>
                <TableCell>{item.auctionDate}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Організатор</TableCell>
                <TableCell>{item.orgname || item.orgid}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>

        <Divider style={{ margin: "24px 0" }} />
        <Typography variant="h6" component="h2" gutterBottom>
          Опис
        </Typography>
        <Typography paragraph>{description}</Typography>

        <Link href="/auctions">← До списку аукціонів</Link>
      </Container>
    </>
  );
}
