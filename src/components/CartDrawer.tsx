import { useEffect } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../lib/cart';
import { formatINR } from '../lib/format';

export default function CartDrawer() {
  const { isOpen, close, lines, subtotal, savings, count, inc, dec, remove } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const deliveryFee = subtotal >= 199 || subtotal === 0 ? 0 : 25;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40 animate-fade" onClick={close} />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-gray-900">My Cart</h2>
              {count > 0 && (
                <span className="rounded-full bg-gray-100 px-2 text-xs font-semibold text-gray-700">{count} items</span>
              )}
            </div>
          </div>
          <button onClick={close} className="rounded-full p-1.5 hover:bg-gray-100" aria-label="Close cart">
            <X size={20} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-50">
              <ShoppingBag size={36} className="text-gray-300" />
            </div>
            <p className="font-semibold text-gray-800">Your cart is empty</p>
            <p className="text-sm text-gray-500">Add items to get started</p>
            <button
              onClick={close}
              className="mt-2 rounded-xl bg-blink px-5 py-2.5 text-sm font-bold text-white hover:bg-blink-dark"
            >
              Start shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 bg-blink-lighter px-4 py-2 text-xs text-blink-dark">
              <span>🚚 Delivery in 8 minutes</span>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-3">
              {lines.map((l) => (
                <div key={l.id} className="flex items-center gap-3 border-b border-gray-50 py-3">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                    {l.image ? (
                      <img src={l.image} alt={l.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-lg">🛒</div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-800">{l.name}</p>
                    <p className="text-xs text-gray-500">{l.unit}</p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg border border-blink bg-white py-1 text-blink">
                    <button onClick={() => dec(l.id)} className="px-1" aria-label="Decrease">
                      <Minus size={12} strokeWidth={3} />
                    </button>
                    <span className="min-w-[1.2ch] text-center text-sm font-bold">{l.qty}</span>
                    <button onClick={() => inc(l.id)} className="px-1" aria-label="Increase">
                      <Plus size={12} strokeWidth={3} />
                    </button>
                  </div>
                  <div className="w-16 text-right">
                    <p className="text-sm font-bold text-gray-900">{formatINR(l.price * l.qty)}</p>
                    {l.mrp && l.mrp > l.price && (
                      <button
                        onClick={() => remove(l.id)}
                        className="text-gray-300 hover:text-danger"
                        aria-label="Remove"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 p-4">
              <div className="mb-3 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">{formatINR(subtotal)}</span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between text-blink">
                    <span>Savings</span>
                    <span className="font-semibold">-{formatINR(savings)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery fee</span>
                  <span className="font-semibold text-gray-900">{deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}</span>
                </div>
              </div>
              <a
                href="#/checkout"
                onClick={close}
                className="flex items-center justify-between rounded-xl bg-blink px-4 py-3 font-bold text-white transition-colors hover:bg-blink-dark"
              >
                <span>{count} items · {formatINR(subtotal + deliveryFee)}</span>
                <span>Proceed to checkout →</span>
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
