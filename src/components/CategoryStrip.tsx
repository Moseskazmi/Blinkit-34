import type { Category } from '../lib/supabase';

export default function CategoryStrip({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-2">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#/category/${c.slug}`}
            className="group flex w-20 shrink-0 flex-col items-center gap-1 text-center sm:w-24"
          >
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full text-3xl transition-transform duration-200 group-hover:scale-105 sm:h-24 sm:w-24"
              style={{ backgroundColor: c.color }}
            >
              <span>{c.icon}</span>
            </div>
            <span className="line-clamp-2 text-[11px] font-medium leading-tight text-gray-700 sm:text-xs">
              {c.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
