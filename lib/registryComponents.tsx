import React from "react";
import RegisterObjectOne from "../src/legacy/register/RegisterObjectOne.js";
import AssetsOne from "../src/legacy/register/AssetsOne.js";
import ExecutionOne from "../src/legacy/register/execution/One.js";
import AnnouncementOne from "../src/legacy/register/announcement/One.js";
import ImprovementsAnnouncementOne from "../src/legacy/register/improvements_announcement/One.js";
import CompensationAnnouncementOne from "../src/legacy/register/compensation_announcement/One.js";
import RedemptionOne from "../src/legacy/register/redemption/One.js";
import AssetsLargeOne from "../src/legacy/register/largePrivatization/asset/AssetsOne.js";
import ExecutionLargeOne from "../src/legacy/register/largePrivatization/execution/One.js";
import AnnouncementLargeOne from "../src/legacy/register/largePrivatization/announcement/One.js";
import RedemptionLargeOne from "../src/legacy/register/largePrivatization/redemption/One.js";
import SanctionedOne from "../src/legacy/register/sanctionedAuctionChain/One.js";
import { guestConfig } from "./guestConfig";

const noop = () => undefined;

const COMPONENTS: Record<string, any> = {
  objects: RegisterObjectOne,
  assets: AssetsOne,
  "assets-large": AssetsLargeOne,
  executions: ExecutionOne,
  "executions-large": ExecutionLargeOne,
  announcements: AnnouncementOne,
  "announcements-large": AnnouncementLargeOne,
  improvements: ImprovementsAnnouncementOne,
  compensations: CompensationAnnouncementOne,
  redemptions: RedemptionOne,
  "redemptions-large": RedemptionLargeOne,
  sanctioned: SanctionedOne,
};

export function hasRegistryComponent(slug: string): boolean {
  return Boolean(COMPONENTS[slug]);
}

export function RegistryEntityView({
  slug,
  id,
  initialData,
}: {
  slug: string;
  id: string;
  initialData: any;
}) {
  const Component = COMPONENTS[slug];
  if (!Component) return null;
  return (
    <Component
      id={id}
      initialData={initialData}
      config={guestConfig}
      setPage={noop}
      setOpenLoader={noop}
      setDataForEdit={noop}
      setDataForUse={noop}
      setObjectId={noop}
      setObjectId2={noop}
    />
  );
}
