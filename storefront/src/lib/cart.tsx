"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { products } from "@/data/products";
import { store } from "@/data/store";
import type { CartLine, Product } from "@/lib/types";

const STORAGE_KEY = "zmanix.cart.v1";

type CartContextValue = {
  lines: CartLine[];
  detailed: { line: CartLine; product: Product }[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  ready: boolean;
  add: (slug: string, color: string, qty?: number) => void;
  setQty: (slug: string, color: string, qty: number) => void;
  remove: (slug: string, color: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function sameLine(a: CartLine, slug: string, color: string) {
  return a.slug === slug && a.color === color;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: CartLine[] = JSON.parse(raw);
        setLines(parsed.filter((l) => products.some((p) => p.slug === l.slug)));
      }
    } catch {
      // ignore malformed storage
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const add = useCallback((slug: string, color: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => sameLine(l, slug, color));
      if (existing) {
        return prev.map((l) => (sameLine(l, slug, color) ? { ...l, qty: Math.min(10, l.qty + qty) } : l));
      }
      return [...prev, { slug, color, qty }];
    });
  }, []);

  const setQty = useCallback((slug: string, color: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !sameLine(l, slug, color))
        : prev.map((l) => (sameLine(l, slug, color) ? { ...l, qty: Math.min(10, qty) } : l)),
    );
  }, []);

  const remove = useCallback((slug: string, color: string) => {
    setLines((prev) => prev.filter((l) => !sameLine(l, slug, color)));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const detailed = lines
      .map((line) => {
        const product = products.find((p) => p.slug === line.slug);
        return product ? { line, product } : null;
      })
      .filter((x): x is { line: CartLine; product: Product } => x !== null);

    const subtotal = detailed.reduce((sum, { line, product }) => sum + product.price * line.qty, 0);
    const shipping = subtotal === 0 || subtotal >= store.freeShippingOver ? 0 : store.shippingFlat;

    return {
      lines,
      detailed,
      count: lines.reduce((sum, l) => sum + l.qty, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      ready,
      add,
      setQty,
      remove,
      clear,
    };
  }, [lines, ready, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
