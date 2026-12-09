import { site } from "@/config/site";

/**
 * Order ids follow the client's series: SOS-WA-2026-00001, SOS-WA-2026-00002 … (five digits, restarts each year).
 * The number comes only from the server's atomic counter (src/app/api/order-id/route.ts), never from the browser.
 */

/** Year in India, so ids roll over at midnight IST on 1 January. */
export const orderYear = (d = new Date()) =>
  Number(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", year: "numeric" }).format(d));

export const formatOrderId = (year: number, n: number) =>
  `${site.orderIdPrefix}-${year}-${String(n).padStart(5, "0")}`;

export const ORDER_ID_RE = new RegExp(`^${site.orderIdPrefix}-\\d{4}-\\d{5,}$`);

/** A fresh random key for one order attempt. Retries of the same order reuse it, so they get the same id. */
export const newOrderKey = () => crypto.randomUUID();

/**
 * Asks the server for the next id in the series (retrying the same `key` once). Returns null if the counter
 * cannot be reached: the caller must then show an error and NOT send the order.
 */
export async function requestOrderId(key: string): Promise<string | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 8000);
    try {
      const res = await fetch("/api/order-id", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
        signal: ctrl.signal,
        cache: "no-store",
      });
      if (res.ok) {
        const { id } = (await res.json()) as { id?: unknown };
        if (typeof id === "string" && ORDER_ID_RE.test(id)) return id;
      }
    } catch {
      /* offline or counter unavailable: try once more */
    } finally {
      clearTimeout(t);
    }
  }
  return null;
}
