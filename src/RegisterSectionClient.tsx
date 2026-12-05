import React from "react";
import Register from "./legacy/register/Register.js";
import LeaseRequest from "./legacy/register/LeaseRequest.js";
import LeaseAction from "./legacy/register/LeaseAction.js";
import LeaseContracts from "./legacy/register/LeaseContracts.js";
import Assets from "./legacy/register/Assets.js";
import Execution from "./legacy/register/execution/All.js";
import Announcement from "./legacy/register/announcement/All.js";
import ImprovementsAnnouncement from "./legacy/register/improvements_announcement/All.js";
import CompensationAnnouncement from "./legacy/register/compensation_announcement/All.js";
import Redemption from "./legacy/register/redemption/All.js";
import AssetsLarge from "./legacy/register/largePrivatization/asset/Assets.js";
import ExecutionLarge from "./legacy/register/largePrivatization/execution/All.js";
import AnnouncementLarge from "./legacy/register/largePrivatization/announcement/All.js";
import RedemptionLarge from "./legacy/register/largePrivatization/redemption/All.js";
import { setPageAdapter } from "./navigation";
import { UserConfig } from "../lib/session";

const noop = () => undefined;

const SECTIONS: Record<string, any> = {
  register: Register,
  leaserequest: LeaseRequest,
  leaseaction: LeaseAction,
  leasecontracts: LeaseContracts,
  assets: Assets,
  execution: Execution,
  announcements: Announcement,
  improvementsannouncements: ImprovementsAnnouncement,
  compensationannouncements: CompensationAnnouncement,
  redemption: Redemption,
  assetsLarge: AssetsLarge,
  executionLarge: ExecutionLarge,
  announcementsLarge: AnnouncementLarge,
  redemptionLarge: RedemptionLarge,
};

export default function RegisterSectionClient({
  config,
  section,
}: {
  config: UserConfig;
  section: string;
}) {
  const Component = SECTIONS[section] || Register;

  return (
    <Component
      config={config}
      setPage={setPageAdapter}
      setDraftId={noop}
      setDataForEdit={noop}
      objectid=""
    />
  );
}
