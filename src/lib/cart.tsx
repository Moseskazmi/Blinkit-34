import { createContext, useContext, useEffect, useMemo, useState, ReactNode, useCallback } from 'react';
import type { CartLine, Product } from './supabase';

type CartCtx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  savings: number;
  add: (p: Product) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  qtyOf: (id: string) => number;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE_KEY = 'blink_cart_v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartLine[]) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const add = useCallback((p: Product) => {
    setLines((cur) => {
      const found = cur.find((l) => l.id === p.id);
      if (found) return cur.map((l) => (l.id === p.id ? { ...l, qty: l.qty + 1 } : l));
      return [
        ...cur,
        {
          id: p.id,
          name: p.name,
          slug: p.slug,
          image: p.image,
          price: Number(p.price),
          mrp: p.mrp ? Number(p.mrp) : null,
          unit: p.unit,
          qty: 1,
        },
      ];
    });
  }, []);

  const inc = useCallback((id: string) => {
    setLines((cur) => cur.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)));
  }, []);

  const dec = useCallback((id: string) => {
    setLines((cur) =>
      cur
        .map((l) => (l.id === id ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0)
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((cur) => cur.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const qtyOf = useCallback((id: string) => lines.find((l) => l.id === id)?.qty ?? 0, [lines]);

  const value = useMemo<CartCtx>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const savings = lines.reduce(
      (s, l) => s + (l.mrp ? (Number(l.mrp) - l.price) * l.qty : 0),
      0
    );
    return { lines, count, subtotal, savings, add, inc, dec, remove, clear, isOpen, open, close, qtyOf };
  }, [lines, isOpen, add, inc, dec, remove, clear, open, close, qtyOf]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
