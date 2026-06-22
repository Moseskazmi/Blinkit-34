import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../lib/cart';
import { formatINR } from '../lib/format';

export default function Cart() {
  const { lines, subtotal, savings, count, inc, dec, remove, clear } = useCart();
  const deliveryFee = subtotal >= 199 || subtotal === 0 ? 0 : 25;

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-3 px-4 py-20 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-50">
          <ShoppingBag size={44} className="text-gray-300" />
        </div>
        <p className="text-xl font-bold text-gray-900">Your cart is empty</p>
        <p className="text-sm text-gray-500">Add some products to get started.</p>
        <a
          href="#/"
          className="mt-3 rounded-xl bg-blink px-6 py-3 text-sm font-bold text-white hover:bg-blink-dark"
        >
          Start shopping
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold text-gray-900">Cart</h1>
      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-gray-100 bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
              <p className="font-bold text-gray-900">{count} items in cart</p>
              <button
                onClick={clear}
                className="flex items-center gap-1 text-xs font-semibold text-danger hover:underline"
              >
                <Trash2 size={14} /> Clear cart
              </button>
            </div>
            {lines.map((l) => (
              <div key={l.id} className="flex items-center gap-3 border-b border-gray-50 px-4 py-3 last:border-0">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                  {l.image ? (
                    <img src={l.image} alt={l.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xl">🛒</div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <a href={`#/product/${l.slug}`} className="hover:text-blink">
                    <p className="truncate text-sm font-medium text-gray-800">{l.name}</p>
                  </a>
                  <p className="text-xs text-gray-500">{l.unit}</p>
                  {l.mrp && l.mrp > l.price && (
                    <p className="text-xs text-blink">You save {formatINR((l.mrp - l.price) * l.qty)}</p>
                  )}
                </div>
                <div className="flex items-center gap-1.5 rounded-lg border border-blink bg-white py-1 text-blink">
                  <button onClick={() => dec(l.id)} className="px-1.5" aria-label="Decrease">
                    <Minus size={14} strokeWidth={3} />
                  </button>
                  <span className="min-w-[1.2ch] text-center text-sm font-bold">{l.qty}</span>
                  <button onClick={() => inc(l.id)} className="px-1.5" aria-label="Increase">
                    <Plus size={14} strokeWidth={3} />
                  </button>
                </div>
                <div className="w-20 text-right">
                  <p className="text-sm font-bold text-gray-900">{formatINR(l.price * l.qty)}</p>
                  <button
                    onClick={() => remove(l.id)}
                    className="mt-1 text-xs text-gray-400 hover:text-danger"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
            <h2 className="text-base font-bold text-gray-900">Bill details</h2>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery fee</span>
                <span className="font-semibold">{deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}</span>
              </div>
              {savings > 0 && (
                <div className="flex justify-between text-blink">
                  <span>Total savings</span>
                  <span className="font-semibold">-{formatINR(savings)}</span>
                </div>
              )}
            </div>
            <div className="mt-3 border-t border-gray-100 pt-3">
              <div className="flex justify-between text-base font-extrabold text-gray-900">
                <span>To pay</span>
                <span>{formatINR(subtotal + deliveryFee)}</span>
              </div>
            </div>
            <a
              href="#/checkout"
              className="mt-4 flex w-full items-center justify-between rounded-xl bg-blink px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-blink-dark"
            >
              <span>{count} items</span>
              <span className="flex items-center gap-1">
                Checkout <ArrowRight size={16} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
