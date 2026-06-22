import { useEffect, useState } from 'react';
import { fetchProduct, supabase, type Product, type Category } from '../lib/supabase';
import { ChevronRight, Zap, ShieldCheck, Truck, Plus, Minus } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../lib/cart';
import { formatINR, discountPct } from '../lib/format';

export default function ProductDetail({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  const { add, inc, dec, qtyOf } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    window.scrollTo(0, 0);
    (async () => {
      try {
        const p = await fetchProduct(slug);
        if (!mounted) return;
        setProduct(p);
        if (!p?.category_id) return;
        const { data: catData } = await supabase
          .from('categories')
          .select('*')
          .eq('id', p.category_id)
          .maybeSingle();
        if (!mounted) return;
        setCategory(catData as Category | null);
        const { data } = await supabase
          .from('products')
          .select('*')
          .eq('category_id', p.category_id)
          .neq('id', p.id)
          .limit(6);
        if (!mounted) return;
        setRelated((data ?? []) as Product[]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="h-96 animate-pulse rounded-2xl bg-gray-100" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <p className="text-2xl font-bold text-gray-900">Product not found</p>
        <a href="#/" className="mt-4 inline-block text-sm font-semibold text-blink hover:underline">
          ← Back to home
        </a>
      </div>
    );
  }

  const qty = qtyOf(product.id);
  const dc = discountPct(product.mrp ? Number(product.mrp) : null, Number(product.price));

  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      <nav className="flex items-center gap-1 text-xs text-gray-500">
        <a href="#/" className="hover:text-blink">Home</a>
        <ChevronRight size={12} />
        {category && (
          <>
            <a href={`#/category/${category.slug}`} className="hover:text-blink">{category.name}</a>
            <ChevronRight size={12} />
          </>
        )}
        <span className="font-semibold text-gray-800">{product.name}</span>
      </nav>

      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-50">
            {product.image ? (
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-6xl">🛒</div>
            )}
            {dc > 0 && (
              <div className="absolute left-3 top-3 rounded-md bg-accent px-2 py-1 text-xs font-bold text-black">
                {dc}% OFF
              </div>
            )}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-blink">⏱ Delivery in 8 minutes</p>
          <h1 className="mt-1 text-2xl font-extrabold text-gray-900">{product.name}</h1>
          <p className="mt-2 text-sm text-gray-600">{product.description}</p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-gray-900">{formatINR(Number(product.price))}</span>
            {product.mrp && Number(product.mrp) > Number(product.price) && (
              <>
                <span className="text-base text-gray-400 line-through">{formatINR(Number(product.mrp))}</span>
                <span className="rounded bg-blink-lighter px-1.5 py-0.5 text-xs font-semibold text-blink-dark">
                  Save {formatINR(Number(product.mrp) - Number(product.price))}
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-sm text-gray-500">Unit: {product.unit}</p>
          {product.brand && <p className="text-sm text-gray-500">Brand: {product.brand}</p>}

          <div className="mt-6">
            {qty === 0 ? (
              <button
                onClick={() => add(product)}
                className="w-full rounded-xl border-2 border-blink bg-white py-3 text-sm font-bold uppercase tracking-wide text-blink transition-colors hover:bg-blink hover:text-white sm:w-auto sm:px-12"
              >
                Add to cart
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-3 rounded-xl border-2 border-blink bg-blink px-2 py-2 text-white">
                  <button onClick={() => dec(product.id)} className="px-2" aria-label="Decrease">
                    <Minus size={16} strokeWidth={3} />
                  </button>
                  <span className="min-w-[1.5ch] text-center text-base font-bold">{qty}</span>
                  <button onClick={() => inc(product.id)} className="px-2" aria-label="Increase">
                    <Plus size={16} strokeWidth={3} />
                  </button>
                </div>
                <span className="text-sm font-semibold text-gray-700">in cart</span>
              </div>
            )}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <Feature icon={<Zap size={16} />} label="8-min delivery" />
            <Feature icon={<Truck size={16} />} label="Free over ₹199" />
            <Feature icon={<ShieldCheck size={16} />} label="Best price" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="border-b border-gray-200 pb-3 text-xl font-extrabold text-gray-900">
            You might also like
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Feature({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-gray-100 bg-white p-3 text-xs font-semibold text-gray-700 shadow-card">
      <span className="text-blink">{icon}</span>
      {label}
    </div>
  );
}
