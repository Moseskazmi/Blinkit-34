import { useEffect, useState } from 'react';
import { MapPin, Search, ShoppingCart, ChevronDown, User } from 'lucide-react';
import { useCart } from '../lib/cart';
import { useAuth } from '../lib/auth';
import { useRoute } from '../lib/router';

export default function Navbar() {
  const { count, open } = useCart();
  const { user, signOut } = useAuth();
  const route = useRoute();
  const initialQuery = route.query.get('q') ?? '';
  const [q, setQ] = useState(initialQuery);

  useEffect(() => {
    setQ(route.query.get('q') ?? '');
  }, [route]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = q.trim();
    if (trimmed) window.location.hash = `#/search?q=${encodeURIComponent(trimmed)}`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-6">
        <a href="#/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-9 items-center rounded-lg bg-blink px-2.5 font-extrabold text-white" style={{ letterSpacing: '-0.02em' }}>
            blink<span className="text-accent">it</span>
          </div>
        </a>

        <button className="hidden shrink-0 items-center gap-2 border-r border-gray-200 pr-4 text-left text-sm md:flex">
          <span className="flex flex-col">
            <span className="text-[10px] font-semibold uppercase text-gray-500">Delivery in 8 minutes</span>
            <span className="flex items-center gap-1 font-semibold text-gray-900">
              <MapPin size={14} className="text-blink" />
              New Delhi, India
            </span>
          </span>
          <ChevronDown size={14} className="text-gray-500" />
        </button>

        <form onSubmit={submitSearch} className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder='Search "milk, bread, eggs"'
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm font-medium text-gray-800 outline-none transition-colors focus:border-blink focus:bg-white"
          />
        </form>

        {user ? (
          <div className="flex shrink-0 items-center gap-3">
            <a href="#/orders" className="hidden text-sm font-semibold text-gray-800 hover:text-blink sm:block">Orders</a>
            <button
              onClick={() => signOut()}
              className="flex items-center gap-1 text-sm font-semibold text-gray-800 hover:text-blink"
            >
              <User size={16} /> Logout
            </button>
          </div>
        ) : (
          <a href="#/login" className="hidden shrink-0 text-sm font-semibold text-gray-900 hover:text-blink sm:block">
            Login
          </a>
        )}

        <button
          onClick={open}
          className="relative flex shrink-0 items-center gap-2 rounded-xl bg-blink px-3 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blink-dark"
        >
          <ShoppingCart size={18} />
          <span className="hidden sm:inline">Cart</span>
          {count > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-extrabold text-black">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
