import { site } from "@/config/site";

/** Order ids follow the client's series: SOS-WA-2026-001, SOS-WA-2026-002 … (restarts each year). */

/** Year in India, so ids roll over at midnight IST on 1 January. */
export const orderYear = (d = new Date()) =>
  Number(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", year: "numeric" }).format(d));

export const formatOrderId = (year: number, n: number) =>
  `${site.orderIdPrefix}-${year}-${String(n).padStart(3, "0")}`;

export const ORDER_ID_RE = new RegExp(`^${site.orderIdPrefix}-\\d{4}-(\\d{3,}|X[A-Z0-9]{5})$`);

/**
 * Used only if the counter cannot be reached, so an order is never blocked. Letters (not a number)
 * make it clear it is outside the series and keep it from clashing with one.
 */
export function fallbackOrderId() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(5);
  crypto.getRandomValues(bytes);
  return `${site.orderIdPrefix}-${orderYear()}-X${Array.from(bytes, (b) => abc[b % abc.length]).join("")}`;
}

/** Asks the site for the next id in the series; falls back after a few seconds. */
export async function requestOrderId(): Promise<string> {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch("/api/order-id", { method: "POST", signal: ctrl.signal, cache: "no-store" });
    clearTimeout(t);
    if (res.ok) {
      const { id } = (await res.json()) as { id?: unknown };
      if (typeof id === "string" && ORDER_ID_RE.test(id)) return id;
    }
  } catch {
    /* offline, local dev or counter unavailable */
  }
  return fallbackOrderId();
}
