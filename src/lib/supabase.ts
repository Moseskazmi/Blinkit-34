import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, anon, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  sort_order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  brand: string | null;
  category_id: string | null;
  image: string | null;
  price: number;
  mrp: number | null;
  unit: string | null;
  stock: number;
  is_bestseller: boolean;
  is_premium: boolean;
};

export type CartLine = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  price: number;
  mrp: number | null;
  unit: string | null;
  qty: number;
};

export type OrderRow = {
  id: string;
  total: number;
  status: string;
  address: string | null;
  payment_method: string;
  created_at: string;
  items?: {
    id: string;
    product_name: string;
    product_image: string | null;
    price: number;
    quantity: number;
    unit: string | null;
  }[];
};

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchBestsellers(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_bestseller', true)
    .limit(12);
  if (error) throw error;
  return data ?? [];
}

export async function fetchProductsByCategory(slug: string): Promise<{ category: Category | null; products: Product[] }> {
  const { data: cat } = await supabase.from('categories').select('*').eq('slug', slug).maybeSingle();
  if (!cat) return { category: null, products: [] };
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category_id', cat.id)
    .order('is_bestseller', { ascending: false })
    .order('name', { ascending: true });
  if (error) throw error;
  return { category: cat, products: data ?? [] };
}

export async function fetchProduct(slug: string): Promise<Product | null> {
  const { data, error } = await supabase.from('products').select('*').eq('slug', slug).maybeSingle();
  if (error) throw error;
  return data;
}

export async function searchProducts(q: string): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .ilike('name', `%${q}%`)
    .order('is_bestseller', { ascending: false })
    .limit(40);
  if (error) throw error;
  return data ?? [];
}

export async function fetchOrders(userId: string): Promise<OrderRow[]> {
  const { data, error } = await supabase
    .from('orders')
    .select('*, items(*)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function placeOrder(
  userId: string,
  lines: CartLine[],
  address: string,
  paymentMethod: string
): Promise<OrderRow | null> {
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const { data: order, error } = await supabase
    .from('orders')
    .insert({ user_id: userId, total, address, payment_method: paymentMethod, status: 'Delivered' })
    .select()
    .single();
  if (error) throw error;
  const items = lines.map((l) => ({
    order_id: order.id,
    product_name: l.name,
    product_image: l.image,
    price: l.price,
    quantity: l.qty,
    unit: l.unit,
  }));
  const { error: iErr } = await supabase.from('order_items').insert(items);
  if (iErr) throw iErr;
  return order;
}
