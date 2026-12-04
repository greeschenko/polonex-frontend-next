import React, { useEffect, useState } from "react";

// Тимчасова заглушка для CSR catch-all. На Етапі 1 тут буде наявний App.
export default function SpaPlaceholder() {
  const [path, setPath] = useState("");
  const [user, setUser] = useState<string>("guest");

  useEffect(() => {
    setPath(window.location.pathname);

    fetch("/prozorrosale/user/session-auth", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.email) setUser(data.email);
      })
      .catch(() => undefined);
  }, []);

  return (
    <div style={{ padding: 24, fontFamily: "Roboto, Arial, sans-serif" }}>
      <h1>CSR catch-all (без SSR)</h1>
      <p>
        Шлях: <code>{path || "…"}</code>
      </p>
      <p>Користувач: {user}</p>
      <p>
        Тут пізніше рендеритиметься наявний React-застосунок з{" "}
        <code>ssr: false</code>.
      </p>
      <a href="/">← На SSR-сторінку</a>
    </div>
  );
}
