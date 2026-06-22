import { Plus, Minus } from 'lucide-react';
import type { Product } from '../lib/supabase';
import { useCart } from '../lib/cart';
import { formatINR, discountPct } from '../lib/format';

export default function ProductCard({ product }: { product: Product }) {
  const { add, inc, dec, qtyOf } = useCart();
  const qty = qtyOf(product.id);
  const dc = discountPct(product.mrp ? Number(product.mrp) : null, Number(product.price));

  return (
    <div className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-3 shadow-card transition-all hover:shadow-card-hover hover:border-gray-200 animate-fade-in">
      <a href={`#/product/${product.slug}`} className="relative block">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-3xl">🛒</div>
          )}
          {dc > 0 && (
            <div className="absolute left-2 top-2 rounded-md bg-accent px-1.5 py-0.5 text-[10px] font-bold text-black">
              {dc}% OFF
            </div>
          )}
          {product.is_bestseller && (
            <div className="absolute right-2 top-2 rounded bg-blink px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-white">
              Bestseller
            </div>
          )}
        </div>
      </a>

      <div className="mt-2 flex-1">
        <div className="flex h-8 items-end">
          <button
            type="button"
            className="rounded bg-gray-50 px-1 text-[10px] font-semibold text-gray-500"
            title="Delivery time"
          >
            ⏱ 8 mins
          </button>
        </div>
        <a href={`#/product/${product.slug}`} className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm font-medium text-gray-800 hover:text-blink">
          {product.name}
        </a>
        <p className="mt-0.5 text-xs text-gray-500">{product.unit}</p>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-gray-900">{formatINR(Number(product.price))}</p>
          {product.mrp && Number(product.mrp) > Number(product.price) && (
            <p className="text-[11px] text-gray-400 line-through">{formatINR(Number(product.mrp))}</p>
          )}
        </div>

        {qty === 0 ? (
          <button
            type="button"
            onClick={() => add(product)}
            className="rounded-lg border-2 border-blink bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blink transition-colors hover:bg-blink hover:text-white"
          >
            Add
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border-2 border-blink bg-blink py-1 text-white">
            <button type="button" onClick={() => dec(product.id)} className="px-1.5" aria-label="Decrease">
              <Minus size={14} strokeWidth={3} />
            </button>
            <span className="min-w-[1ch] text-center text-sm font-bold">{qty}</span>
            <button type="button" onClick={() => inc(product.id)} className="px-1.5" aria-label="Increase">
              <Plus size={14} strokeWidth={3} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
