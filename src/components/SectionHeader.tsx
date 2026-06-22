import { Link2 } from 'lucide-react';

export default function SectionHeader({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle?: string;
  href?: string;
}) {
  return (
    <div className="flex items-end justify-between border-b border-gray-200 pb-3">
      <div>
        <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">{title}</h2>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>
      {href && (
        <a href={href} className="flex items-center gap-1 text-sm font-semibold text-blink hover:text-blink-dark">
          See all <Link2 size={14} />
        </a>
      )}
    </div>
  );
}
