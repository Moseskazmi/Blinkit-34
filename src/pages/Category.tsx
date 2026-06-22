import { useEffect, useState } from 'react';
import { fetchProductsByCategory, fetchCategories, type Category, type Product } from '../lib/supabase';
import ProductCard from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';

export default function CategoryPage({ slug }: { slug: string }) {
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<'relevance' | 'price-low' | 'price-high'>('relevance');

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    (async () => {
      try {
        const [result, all] = await Promise.all([fetchProductsByCategory(slug), fetchCategories()]);
        if (!mounted) return;
        setCategory(result.category);
        setProducts(result.products);
        setCats(all);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [slug]);

  const visible = [...products].sort((a, b) => {
    if (sort === 'price-low') return Number(a.price) - Number(b.price);
    if (sort === 'price-high') return Number(b.price) - Number(a.price);
    return 0;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-xs text-gray-500">
        <a href="#/" className="hover:text-blink">Home</a>
        <ChevronRight size={12} />
        <span className="font-semibold text-gray-800">{category?.name ?? 'Category'}</span>
      </nav>

      <div className="mt-4 flex flex-col gap-6 lg:flex-row">
        {/* Sidebar categories */}
        <aside className="lg:w-60 lg:shrink-0">
          <div className="rounded-2xl border border-gray-100 bg-white p-2 shadow-card">
            <p className="px-2 py-2 text-xs font-bold uppercase text-gray-500">Categories</p>
            <ul className="space-y-0.5">
              {cats.map((c) => {
                const active = c.slug === slug;
                return (
                  <li key={c.id}>
                    <a
                      href={`#/category/${c.slug}`}
                      className={`flex items-center gap-2 rounded-lg px-2 py-2 text-sm transition-colors ${
                        active ? 'bg-blink-lighter font-semibold text-blink-dark' : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-lg">{c.icon}</span>
                      <span className="flex-1 truncate">{c.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-extrabold text-gray-900">{category?.name}</h1>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-blink"
            >
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
          <p className="mt-1 text-sm text-gray-500">{products.length} products available</p>

          {loading ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-72 animate-pulse rounded-2xl bg-gray-100" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-gray-200 p-10 text-center">
              <p className="font-semibold text-gray-700">No products in this category yet.</p>
              <a href="#/" className="mt-3 inline-block text-sm font-semibold text-blink hover:underline">
                ← Back to home
              </a>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
