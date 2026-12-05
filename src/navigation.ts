// Адаптер для legacy-компонентів, які викликають props.setPage(page).
// Перетворює state-based навігацію SPA на звичайні URL Next.
export function setPageAdapter(page: string, id?: string) {
  if (typeof window === "undefined") return;

  const routes: Record<string, string> = {
    landing: "/",
    newlanding: "/",
    main: "/",
    register: "/register",
    dashboard: "/site/cdb3/dashboard",
    auctions: "/auctions",
    polonexauctionsall: "/auctions",
    login: "/prozorrosale/user/login",
    regselect: "/prozorrosale/user/regselect",
  };

  const url = routes[page];
  if (url) {
    window.location.href = url;
    return;
  }

  // Fallback: legacy SPA route (рендериться CSR через catch-all).
  window.location.href = id ? `/site/cdb3/${page}/${id}` : `/site/cdb3/${page}`;
}
