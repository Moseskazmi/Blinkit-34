import { useEffect, useState } from 'react';
import { Zap, Clock, ShieldCheck } from 'lucide-react';
import {
  fetchCategories,
  fetchBestsellers,
  fetchProductsByCategory,
  type Category,
  type Product,
} from '../lib/supabase';
import CategoryStrip from '../components/CategoryStrip';
import ProductCard from '../components/ProductCard';
import SectionHeader from '../components/SectionHeader';

const HERO_BG = 'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=1200';

const MARQUEE_ITEMS = [
  'Free delivery above ₹199',
  'Delivery in 8 minutes',
  'Fresh fruits & vegetables',
  '20% off on first order',
  'Get groceries at lowest prices',
];

export default function Home() {
  const [cats, setCats] = useState<Category[]>([]);
  const [bestsellers, setBestsellers] = useState<Product[]>([]);
  const [sections, setSections] = useState<{ category: Category; products: Product[] }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [c, b] = await Promise.all([fetchCategories(), fetchBestsellers()]);
        const featured = c.slice(0, 4);
        const results = await Promise.all(featured.map((fc) => fetchProductsByCategory(fc.slug)));
        if (!mounted) return;
        setCats(c);
        setBestsellers(b);
        setSections(
          results
            .filter((r) => r.category && r.products.length)
            .map((r) => ({ category: r.category as Category, products: r.products.slice(0, 12) }))
        );
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
      {/* Marquee */}
      <div className="overflow-hidden bg-blink py-1.5 text-white">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap pr-12 text-xs font-medium">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((m, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="text-accent">★</span> {m}
            </span>
          ))}
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-blink-darker">
        <div className="absolute inset-0">
          <img src={HERO_BG} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-blink-darker via-blink-darker/80 to-transparent" />
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:py-16 md:py-20">
          <div className="max-w-xl text-white animate-fade-in">
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl" style={{ letterSpacing: '-0.02em' }}>
              Groceries <br /> delivered in <span className="text-accent">8 minutes</span>
            </h1>
            <p className="mt-3 max-w-md text-sm text-white/80 sm:text-base">
              Get your daily essentials delivered to your doorstep at the best prices.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#/category/fruits-vegetables"
                className="rounded-xl bg-accent px-5 py-3 text-sm font-bold text-black transition-transform hover:scale-105"
              >
                Shop now
              </a>
              <a
                href="#/search?q=milk"
                className="rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Browse all
              </a>
            </div>
          </div>

          <div className="mt-2 flex gap-3">
            <Feature icon={<Zap size={16} />} label="8-min delivery" />
            <Feature icon={<Clock size={16} />} label="Open 6am–8am" />
            <Feature icon={<ShieldCheck size={16} />} label="Best prices" />
          </div>
        </div>
      </section>

      {/* Category strip */}
      {cats.length > 0 && <div className="py-6"><CategoryStrip categories={cats} /></div>}

      {/* Bestsellers */}
      {bestsellers.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-6">
          <SectionHeader title="Bestsellers" subtitle="Most-loved by customers" href="#/category/snacks-munchies" />
          <ProductGrid products={bestsellers} loading={loading} />
        </section>
      )}

      {/* Category sections */}
      {sections.map(({ category, products }) => (
        <section key={category.id} className="mx-auto max-w-7xl px-4 py-6">
          <SectionHeader title={category.name} href={`#/category/${category.slug}`} />
          <ProductGrid products={products} loading={false} />
        </section>
      ))}

      {loading && sections.length === 0 && (
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-gray-500">Loading products…</div>
      )}
    </div>
  );
}

function Feature({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
      {icon} {label}
    </div>
  );
}

function ProductGrid({ products, loading }: { products: Product[]; loading: boolean }) {
  if (loading && products.length === 0) {
    return (
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-72 animate-pulse rounded-2xl bg-gray-100" />
        ))}
      </div>
    );
  }
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
