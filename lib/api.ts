// Server-side API helper for SSR pages.
// In dev (Next on host) default is http://127.0.0.1/api (nginx gateway).
// In Docker set API_INTERNAL_URL=http://nginx/api.
export const API_INTERNAL_URL =
  process.env.API_INTERNAL_URL || "http://127.0.0.1/api";

export type ApiError = { item: string; msg: string };

export type ApiResponse<T> = {
  errors: ApiError[] | null;
  data: T;
  count?: number;
};

export async function apiGet<T>(
  path: string,
  params?: Record<string, string | number | undefined>,
  revalidate = 60
): Promise<ApiResponse<T>> {
  const url = new URL(API_INTERNAL_URL.replace(/\/$/, "") + path);
  if (params) {
    Object.keys(params).forEach((key) => {
      const value = params[key];
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
    next: { revalidate },
  });

  if (!response.ok) {
    throw new Error(`API ${url.pathname} failed: HTTP ${response.status}`);
  }

  return (await response.json()) as ApiResponse<T>;
}

export type ProcedureListItem = {
  id: string;
  auctionId: string;
  title: string;
  type: string;
  price_primary: string;
  price_discount: string;
  price_secondary: string;
  price_old: string;
  status: string;
  status_date_start: string;
  status_date_end: string;
  auctionDate: string;
  isFav: boolean;
  items?: unknown[];
  orgid?: string;
  orgname?: string;
  img?: string;
  orginfo?: unknown;
};

export type ProcedureDetail = ProcedureListItem & {
  description?: { uk_UA?: string; en_US?: string };
  documents?: Array<{ documentType?: string; url?: string; title?: unknown }>;
  procuringEntity?: Record<string, unknown>;
  sellingEntity?: Record<string, unknown>;
  [key: string]: unknown;
};
