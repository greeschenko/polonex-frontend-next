import { GetServerSidePropsContext } from "next";
import { guestConfig } from "./guestConfig";

export const SESSION_INTERNAL_URL =
  process.env.SESSION_INTERNAL_URL ||
  "http://127.0.0.1/prozorrosale/user/session-auth";

export type UserConfig = typeof guestConfig;

function toConfig(data: any): UserConfig {
  return {
    PROISTEST: false,
    PRODOCURL: "https://procedure.prozorro.sale",
    PROAUCTURL: "https://auction.prozorro.sale",
    PROUSERID: data?.id || "",
    PROUSEREMAIL: data?.email || "",
    PROUSERROLE: data?.role || "guest",
    PROUSERTOCKEN: data?.token || "",
    PROUSERINFO: data?.info || "",
    PROUSERCRYPTINFO: data?.cryptInfo || "",
    PROUSERREGISTERPERMISIONS: data?.registerPermissions || "",
    PROUSERPERMISIONS: data?.permissions || "",
    PROUSERWORKGROUP: data?.workgroup || "",
    PROUSERISAGENT: data?.isAgent || "",
    PROUSEROTHERINFO: data?.otherInfo || "",
  };
}

// Читає PHP-сесію на сервері, передаючи cookie браузера.
// Повертає guestConfig, якщо сесії немає або сервіс недоступний.
export async function getSessionConfig(
  ctx: GetServerSidePropsContext
): Promise<UserConfig> {
  const cookie = ctx.req.headers.cookie;
  if (!cookie) return { ...guestConfig };

  try {
    const res = await fetch(SESSION_INTERNAL_URL, {
      headers: { cookie, accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return { ...guestConfig };
    const data = await res.json();
    return toConfig(data);
  } catch {
    return { ...guestConfig };
  }
}
