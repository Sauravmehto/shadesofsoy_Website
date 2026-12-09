import { getStore } from "@netlify/blobs";
import { formatOrderId, orderYear } from "@/lib/orderId";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KEY_RE = /^[A-Za-z0-9-]{16,64}$/;
const noStore = { "Cache-Control": "no-store" };

/**
 * Hands out the next WhatsApp order id (SOS-WA-<year>-00001, -00002 …).
 *
 * - The counter lives in Netlify Blobs (built into Netlify, no keys or secrets). Every increment is a
 *   conditional write (`onlyIfMatch` / `onlyIfNew`), so two orders at the same moment never get the same number.
 * - The browser sends a random per-order `key`. The first id given for a key is remembered, so a retry
 *   (e.g. the reply was lost) returns the SAME id instead of using up another number.
 * - If the counter cannot be reached this returns 503 and the checkout shows an error — no id is invented.
 * - Outside Netlify (local dev) Blobs is not configured and this returns 503.
 */
export async function POST(req: Request) {
  // Only the site's own pages may ask for ids.
  const origin = req.headers.get("origin");
  if (origin) {
    let sameSite = false;
    try {
      sameSite = new URL(origin).host === new URL(req.url).host;
    } catch {
      /* malformed Origin header */
    }
    if (!sameSite) return Response.json({ error: "forbidden" }, { status: 403 });
  }

  const body = (await req.json().catch(() => null)) as { key?: unknown } | null;
  const key = typeof body?.key === "string" && KEY_RE.test(body.key) ? body.key : null;
  if (!key) return Response.json({ error: "bad-request" }, { status: 400 });

  try {
    const store = getStore({ name: "orders", consistency: "strong" });
    const year = orderYear();
    const requestKey = `request-${key}`;

    // NOTE: store.get()/getWithMetadata() on a key that does not exist yet hang inside Next's route handlers
    // (verified), so existence is always checked first with getMetadata() (a HEAD request, which is safe).
    const readJSON = async <T,>(k: string) =>
      (await store.getMetadata(k, { consistency: "strong" })) ? ((await store.get(k, { type: "json", consistency: "strong" })) as T | null) : null;

    const known = await readJSON<{ id?: string }>(requestKey);
    if (known?.id) return Response.json({ id: known.id }, { headers: noStore });

    const counterKey = `counter-${year}`;
    for (let attempt = 0; attempt < 30; attempt++) {
      const cur = (await store.getMetadata(counterKey, { consistency: "strong" }))
        ? await store.getWithMetadata(counterKey, { type: "json", consistency: "strong" })
        : null;
      const n = cur ? Number((cur.data as { n?: number } | null)?.n ?? 0) + 1 : 1;
      const res = cur
        ? await store.setJSON(counterKey, { n }, { onlyIfMatch: cur.etag })
        : await store.setJSON(counterKey, { n }, { onlyIfNew: true });
      if (!res.modified) {
        // Someone else took that number: wait a moment (random, so they do not collide again) and try the next one.
        await new Promise((r) => setTimeout(r, 10 + Math.random() * 60));
        continue;
      }

      const id = formatOrderId(year, n);
      const saved = await store.setJSON(requestKey, { id }, { onlyIfNew: true });
      if (!saved.modified) {
        // The same order asked twice at the same moment: both get the id that was saved first.
        const first = await readJSON<{ id?: string }>(requestKey);
        if (first?.id) return Response.json({ id: first.id }, { headers: noStore });
      }
      return Response.json({ id }, { headers: noStore });
    }
    return Response.json({ error: "busy" }, { status: 503 });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
