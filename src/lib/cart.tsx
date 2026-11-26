"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products } from "@/data/products";
import type { Product } from "@/types/product";

/**
 * Retail-only shopping cart. Only product codes, quantities and the customize flag are stored
 * (in the visitor's own browser). Prices are always read from the product data, never stored,
 * and customer details are never persisted. Bulk orders go through the bulk enquiry instead.
 */
export interface CartItem {
  code: string;
  qty: number;
  customize: boolean;
}

export interface CartLine extends CartItem {
  key: string;
  product: Product;
  lineTotal: number;
}

const STORAGE_KEY = "sos-cart-v1";
export const MAX_QTY = 999;

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));
export const lineKey = (i: Pick<CartItem, "code" | "customize">) => `${i.code}:${i.customize ? 1 : 0}`;
const findProduct = (code: string) => products.find((p) => p.code === code);

/** Accepts anything (e.g. corrupt or hand-edited storage) and returns only valid items. */
function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const merged = new Map<string, CartItem>();
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const { code, qty, customize } = entry as Record<string, unknown>;
    if (typeof code !== "string" || typeof qty !== "number") continue;
    const product = findProduct(code);
    if (!product) continue;
    const item = { code, qty: clampQty(qty), customize: product.customizable && customize === true };
    merged.set(lineKey(item), item);
  }
  return [...merged.values()];
}

interface CartApi {
  /** False until the saved cart has been read in the browser. */
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (code: string, qty?: number, customize?: boolean) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartApi | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setOpen] = useState(false);

  // Read after mount so server and first client render match.
  useEffect(() => {
    const read = () => {
      try {
        return sanitize(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"));
      } catch {
        return [];
      }
    };
    setItems(read());
    setReady(true);
    const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && setItems(read());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Private mode / blocked storage: the cart still works for this visit.
    }
  }, [items, ready]);

  const add = useCallback((code: string, qty = 1, customize = false) => {
    const product = findProduct(code);
    if (!product) return;
    const next = { code, qty: clampQty(qty), customize: product.customizable && customize };
    setItems((cur) => {
      const found = cur.find((i) => lineKey(i) === lineKey(next));
      return found
        ? cur.map((i) => (i === found ? { ...i, qty: clampQty(i.qty + next.qty) } : i))
        : [...cur, next];
    });
  }, []);

  const setQty = useCallback(
    (key: string, qty: number) =>
      setItems((cur) => cur.map((i) => (lineKey(i) === key ? { ...i, qty: clampQty(qty) } : i))),
    [],
  );
  const remove = useCallback((key: string) => setItems((cur) => cur.filter((i) => lineKey(i) !== key)), []);
  const clear = useCallback(() => setItems([]), []);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const value = useMemo<CartApi>(() => {
    const lines = items.flatMap((i) => {
      const product = findProduct(i.code);
      return product ? [{ ...i, key: lineKey(i), product, lineTotal: product.retail.amount * i.qty }] : [];
    });
    return {
      ready,
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      isOpen,
      openCart,
      closeCart,
      add,
      setQty,
      remove,
      clear,
    };
  }, [items, ready, isOpen, openCart, closeCart, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
