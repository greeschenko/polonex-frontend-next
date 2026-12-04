import React from "react";
import AuctionMini from "./legacy/components/AuctionMini.js";

const noop = () => undefined;

type Props = {
  data: any[];
  index: number;
  config: Record<string, unknown>;
};

// Обгортка над наявним AuctionMini для серверного рендеру.
// Клієнтські обробники (ставки, обране) отримують no-op; інтерактивність
// з'явиться після гідрації/перенесення логіки.
export default function AuctionCardSSR({ data, index, config }: Props) {
  return (
    <AuctionMini
      data={data}
      index={index}
      config={config}
      setData={noop}
      setDataChange={noop}
      setFavIds={noop}
      favIds={[]}
      datachange={0}
      bidpulldata={[]}
      bidpulldatachange={0}
      setBidpulldataChange={noop}
      myPullAuctionOn={false}
      userbidsdata={[]}
      updateSearchData={noop}
    />
  );
}
