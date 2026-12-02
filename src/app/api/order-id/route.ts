import { getStore } from "@netlify/blobs";
import { formatOrderId, orderYear } from "@/lib/orderId";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Hands out the next WhatsApp order id (SOS-WA-<year>-001, -002 …).
 * The counter lives in Netlify Blobs (built into Netlify, no keys or secrets). Writes are conditional
 * (only if nobody else wrote in between), so two orders at the same moment never get the same number.
 * Outside Netlify (local dev) this returns 503 and the browser uses a fallback id.
 */
export async function POST(req: Request) {
  // Only the site's own pages may ask for ids.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(req.url).host) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  try {
    const store = getStore({ name: "orders", consistency: "strong" });
    const year = orderYear();
    const key = `counter-${year}`;

    for (let attempt = 0; attempt < 10; attempt++) {
      const cur = await store.getWithMetadata(key, { type: "json", consistency: "strong" });
      const n = cur ? Number((cur.data as { n?: number } | null)?.n ?? 0) + 1 : 1;
      const res = cur
        ? await store.setJSON(key, { n }, { onlyIfMatch: cur.etag })
        : await store.setJSON(key, { n }, { onlyIfNew: true });
      if (res.modified) {
        return Response.json({ id: formatOrderId(year, n) }, { headers: { "Cache-Control": "no-store" } });
      }
    }
    return Response.json({ error: "busy" }, { status: 503 });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
