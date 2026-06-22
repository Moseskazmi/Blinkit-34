import { useEffect, useState } from 'react';
import { Package, ChevronRight } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { fetchOrders, type OrderRow } from '../lib/supabase';
import { formatINR } from '../lib/format';

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    if (!user) {
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const o = await fetchOrders(user.id);
        if (!mounted) return;
        setOrders(o);
      } catch {
        /* ignore */
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user]);

  if (!user) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-20 text-center">
        <Package size={48} className="text-gray-300" />
        <p className="text-lg font-bold text-gray-900">Sign in to view your orders</p>
        <a href="#/login?redirect=orders" className="rounded-xl bg-blink px-6 py-3 text-sm font-bold text-white hover:bg-blink-dark">
          Sign in
        </a>
      </div>
    );
  }

  if (loading) {
    return <div className="mx-auto max-w-3xl px-4 py-16 text-center text-gray-500">Loading orders…</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-20 text-center">
        <Package size={48} className="text-gray-300" />
        <p className="text-lg font-bold text-gray-900">No orders yet</p>
        <p className="text-sm text-gray-500">Your past orders will appear here.</p>
        <a href="#/" className="rounded-xl bg-blink px-6 py-3 text-sm font-bold text-white hover:bg-blink-dark">
          Start shopping
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <h1 className="text-2xl font-extrabold text-gray-900">My Orders</h1>
      <p className="mt-1 text-sm text-gray-500">{orders.length} {orders.length === 1 ? 'order' : 'orders'} placed</p>

      <div className="mt-4 space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card animate-fade-in">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <p className="text-xs text-gray-500">
                  {new Date(o.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <p className="font-mono text-sm font-bold text-gray-900">#{o.id.slice(0, 8)}</p>
              </div>
              <span className="rounded-full bg-blink-lighter px-3 py-1 text-xs font-semibold text-blink-dark">
                {o.status}
              </span>
            </div>

            <div className="mt-3 space-y-2">
              {o.items?.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md bg-gray-50">
                    {item.product_image ? (
                      <img src={item.product_image} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">🛒</div>
                    )}
                  </div>
                  <p className="min-w-0 flex-1 truncate text-sm text-gray-700">{item.product_name}</p>
                  <p className="text-xs text-gray-500">×{item.quantity}</p>
                  <p className="text-sm font-semibold text-gray-900">{formatINR(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
              <div>
                <p className="text-xs text-gray-500">{o.payment_method}</p>
                <p className="text-sm font-extrabold text-gray-900">Total: {formatINR(o.total)}</p>
              </div>
              <a
                href="#/"
                className="flex items-center gap-1 text-sm font-semibold text-blink hover:text-blink-dark"
              >
                Reorder <ChevronRight size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
