import { useEffect, useState } from 'react';
import { searchProducts, type Product } from '../lib/supabase';
import ProductCard from '../components/ProductCard';
import { Search as SearchIcon } from 'lucide-react';

export default function Search({ query }: { query: string }) {
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    (async () => {
      try {
        const r = await searchProducts(query);
        if (!mounted) return;
        setResults(r);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold text-gray-900">
        Search results for "<span className="text-blink">{query}</span>"
      </h1>
      <p className="mt-1 text-sm text-gray-500">{loading ? 'Searching…' : `${results.length} products found`}</p>

      {loading ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-gray-100" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-50">
            <SearchIcon size={36} className="text-gray-300" />
          </div>
          <p className="text-lg font-bold text-gray-800">No products found</p>
          <p className="text-sm text-gray-500">Try a different keyword</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {['milk', 'banana', 'chips', 'cola'].map((s) => (
              <a
                key={s}
                href={`#/search?q=${s}`}
                className="rounded-full border border-gray-200 px-3 py-1 text-sm font-medium text-gray-700 hover:border-blink hover:text-blink"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
