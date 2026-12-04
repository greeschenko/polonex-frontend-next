import React, { useEffect, useState } from "react";
import App from "./legacy/App.js";

const GUEST = {
  PROUSERID: "",
  PROUSEREMAIL: "",
  PROUSERROLE: "guest",
  PROUSERTOCKEN: "",
  PROUSERINFO: "",
  PROUSERCRYPTINFO: "",
  PROUSERREGISTERPERMISIONS: "",
  PROUSERPERMISIONS: "",
  PROUSERWORKGROUP: "",
  PROUSERISAGENT: "",
  PROUSEROTHERINFO: "",
};

export default function LegacyApp() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function bootstrap() {
      const w = window as any;
      Object.keys(GUEST).forEach((key) => {
        w[key] = (GUEST as any)[key];
      });

      try {
        const response = await fetch("/prozorrosale/user/session-auth", {
          credentials: "same-origin",
        });
        if (response.ok) {
          const data = await response.json();
          w.PROUSERID = data.id || "";
          w.PROUSEREMAIL = data.email || "";
          w.PROUSERROLE = data.role || "guest";
          w.PROUSERTOCKEN = data.token || "";
          w.PROUSERINFO = data.info || "";
          w.PROUSERCRYPTINFO = data.cryptInfo || "";
          w.PROUSERREGISTERPERMISIONS = data.registerPermissions || "";
          w.PROUSERPERMISIONS = data.permissions || "";
          w.PROUSERWORKGROUP = data.workgroup || "";
          w.PROUSERISAGENT = data.isAgent || "";
          w.PROUSEROTHERINFO = data.otherInfo || "";
        }
      } catch (error) {
        // Guest mode is a valid state; keep the app usable.
        console.warn("session bootstrap failed", error);
      }

      setReady(true);
    }

    bootstrap();
  }, []);

  if (!ready) {
    return (
      <div style={{ padding: 24, fontFamily: "Roboto, Arial, sans-serif" }}>
        Завантаження…
      </div>
    );
  }

  return <App />;
}
