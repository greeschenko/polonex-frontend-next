import React from "react";
import Register from "./legacy/register/Register.js";
import { setPageAdapter } from "./navigation";
import { UserConfig } from "../lib/session";

export default function RegisterClient({ config }: { config: UserConfig }) {
  return <Register config={config} setPage={setPageAdapter} />;
}
