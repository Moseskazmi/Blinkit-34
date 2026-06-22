export function formatINR(n: number): string {
  return `₹${Number(n).toFixed(0)}`;
}

export function discountPct(mrp: number | null, price: number): number {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
