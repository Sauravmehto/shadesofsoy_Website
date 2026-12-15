"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products } from "@/data/products";
import { isBuyable, type Price, type Product } from "@/types/product";

/** Only products with a price that are not "Launching Soon" can be in the cart. */
type BuyableProduct = Product & { retail: Price };

/**
 * Retail-only shopping cart. Only product codes, quantities, the customize flag, gift-box grouping and
 * the optional gift-box message are stored (in the visitor's own browser). Prices are always read from
 * the product data, never stored, and delivery details are never persisted. Bulk orders go through the
 * bulk enquiry instead.
 */
export interface CartItem {
  code: string;
  qty: number;
  customize: boolean;
  /** Set when the item belongs to a "Create Your Own Gift Box" box; items in one box are packed together. */
  box?: string;
}

export interface CartLine extends CartItem {
  key: string;
  product: BuyableProduct;
  lineTotal: number;
}

export interface GiftBox {
  id: string;
  note: string;
  lines: CartLine[];
  total: number;
}

// v2: product codes were renumbered to match the December 2026 catalogue, so v1 carts are not reused.
const STORAGE_KEY = "sos-cart-v2";
export const MAX_QTY = 999;
export const MAX_NOTE = 200;
const BOX_ID = /^box-[a-z0-9]{1,16}$/;

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));
const cleanNote = (s: unknown) =>
  typeof s === "string" ? s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, MAX_NOTE) : "";
export const lineKey = (i: Pick<CartItem, "code" | "customize" | "box">) =>
  `${i.code}:${i.customize ? 1 : 0}:${i.box ?? ""}`;
const findProduct = (code: string): BuyableProduct | undefined => {
  const p = products.find((x) => x.code === code);
  return p && isBuyable(p) ? p : undefined;
};

interface Stored {
  items: CartItem[];
  notes: Record<string, string>;
}

/** Accepts anything (e.g. corrupt, old-format or hand-edited storage) and returns only valid data. */
function sanitize(raw: unknown): Stored {
  const list = Array.isArray(raw) ? raw : raw && typeof raw === "object" ? (raw as { items?: unknown }).items : [];
  const rawNotes = raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as { notes?: unknown }).notes : null;
  const merged = new Map<string, CartItem>();
  for (const entry of Array.isArray(list) ? list : []) {
    if (!entry || typeof entry !== "object") continue;
    const { code, qty, customize, box } = entry as Record<string, unknown>;
    if (typeof code !== "string" || typeof qty !== "number") continue;
    const product = findProduct(code);
    if (!product) continue;
    const item: CartItem = { code, qty: clampQty(qty), customize: product.customizable && customize === true };
    if (typeof box === "string" && BOX_ID.test(box)) item.box = box;
    merged.set(lineKey(item), item);
  }
  const items = [...merged.values()];
  const live = new Set(items.map((i) => i.box).filter(Boolean));
  const notes: Record<string, string> = {};
  if (rawNotes && typeof rawNotes === "object") {
    for (const [id, note] of Object.entries(rawNotes as Record<string, unknown>)) {
      const n = cleanNote(note);
      if (BOX_ID.test(id) && live.has(id) && n) notes[id] = n;
    }
  }
  return { items, notes };
}

interface CartApi {
  /** False until the saved cart has been read in the browser. */
  ready: boolean;
  /** Every line, loose items and gift-box items alike. */
  lines: CartLine[];
  /** Items not inside a gift box. */
  looseLines: CartLine[];
  boxes: GiftBox[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (code: string, qty?: number, customize?: boolean) => void;
  /** Adds a gift box (candle + add-ons, packed together) with an optional gift message. */
  addBox: (items: { code: string; qty: number }[], note?: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  removeBox: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Stored>({ items: [], notes: {} });
  const [ready, setReady] = useState(false);
  const [isOpen, setOpen] = useState(false);

  // Read after mount so server and first client render match.
  useEffect(() => {
    const read = () => {
      try {
        return sanitize(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"));
      } catch {
        return { items: [], notes: {} };
      }
    };
    setState(read());
    setReady(true);
    const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && setState(read());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      // Re-sanitise on save so notes of emptied boxes are dropped.
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitize(state)));
    } catch {
      // Private mode / blocked storage: the cart still works for this visit.
    }
  }, [state, ready]);

  const add = useCallback((code: string, qty = 1, customize = false) => {
    const product = findProduct(code);
    if (!product) return;
    const next: CartItem = { code, qty: clampQty(qty), customize: product.customizable && customize };
    setState((cur) => {
      const found = cur.items.find((i) => lineKey(i) === lineKey(next));
      const items = found
        ? cur.items.map((i) => (i === found ? { ...i, qty: clampQty(i.qty + next.qty) } : i))
        : [...cur.items, next];
      return { ...cur, items };
    });
  }, []);

  const addBox = useCallback((entries: { code: string; qty: number }[], note = "") => {
    const valid = entries.filter((e) => findProduct(e.code));
    if (!valid.length) return;
    const id = `box-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const items = valid.map((e) => ({ code: e.code, qty: clampQty(e.qty), customize: false, box: id }));
    const n = cleanNote(note);
    setState((cur) => ({ items: [...cur.items, ...items], notes: n ? { ...cur.notes, [id]: n } : cur.notes }));
  }, []);

  const setQty = useCallback(
    (key: string, qty: number) =>
      setState((cur) => ({ ...cur, items: cur.items.map((i) => (lineKey(i) === key ? { ...i, qty: clampQty(qty) } : i)) })),
    [],
  );
  const remove = useCallback(
    (key: string) => setState((cur) => ({ ...cur, items: cur.items.filter((i) => lineKey(i) !== key) })),
    [],
  );
  const removeBox = useCallback(
    (id: string) =>
      setState((cur) => {
        const notes = { ...cur.notes };
        delete notes[id];
        return { items: cur.items.filter((i) => i.box !== id), notes };
      }),
    [],
  );
  const clear = useCallback(() => setState({ items: [], notes: {} }), []);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo<CartApi>(() => {
    const lines = state.items.flatMap((i) => {
      const product = findProduct(i.code);
      return product ? [{ ...i, key: lineKey(i), product, lineTotal: product.retail.amount * i.qty }] : [];
    });
    const boxIds = [...new Set(lines.map((l) => l.box).filter((b): b is string => !!b))];
    const boxes = boxIds.map((id) => {
      const bl = lines.filter((l) => l.box === id);
      return { id, note: state.notes[id] ?? "", lines: bl, total: bl.reduce((n, l) => n + l.lineTotal, 0) };
    });
    return {
      ready,
      lines,
      looseLines: lines.filter((l) => !l.box),
      boxes,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      isOpen,
      openCart,
      closeCart,
      add,
      addBox,
      setQty,
      remove,
      removeBox,
      clear,
    };
  }, [state, ready, isOpen, openCart, closeCart, add, addBox, setQty, remove, removeBox, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
