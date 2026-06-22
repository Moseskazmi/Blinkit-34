import { useState } from 'react';
import { CheckCircle2, MapPin, CreditCard, Wallet, Banknote } from 'lucide-react';
import { useCart } from '../lib/cart';
import { useAuth } from '../lib/auth';
import { placeOrder } from '../lib/supabase';
import { formatINR } from '../lib/format';

type Step = 'address' | 'payment' | 'success';

export default function Checkout() {
  const { lines, subtotal, savings, count, clear } = useCart();
  const { user } = useAuth();
  const deliveryFee = subtotal >= 199 || subtotal === 0 ? 0 : 25;
  const total = subtotal + deliveryFee;

  const [step, setStep] = useState<Step>('address');
  const [address, setAddress] = useState({
    name: user?.email?.split('@')[0] ?? '',
    phone: '',
    house: '',
    street: '',
    city: 'New Delhi',
    pincode: '',
    type: 'Home',
  });
  const [payment, setPayment] = useState('Cash on Delivery');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  if (lines.length === 0 && step !== 'success') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-lg font-bold text-gray-900">Your cart is empty.</p>
        <a href="#/" className="mt-3 inline-block text-sm font-semibold text-blink hover:underline">
          ← Shop now
        </a>
      </div>
    );
  }

  const canProceedAddress =
    address.name && address.phone && address.house && address.street && address.pincode.length === 6;

  const handlePlaceOrder = async () => {
    if (!user) {
      window.location.hash = '#/login?redirect=checkout';
      return;
    }
    setPlacing(true);
    setError(null);
    try {
      const fullAddress = `${address.name}, ${address.house}, ${address.street}, ${address.city} - ${address.pincode}, Phone: ${address.phone}`;
      const order = await placeOrder(user.id, lines, fullAddress, payment);
      setOrderId(order?.id ?? null);
      clear();
      setStep('success');
      window.scrollTo(0, 0);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-4 px-4 py-16 text-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blink-lighter">
          <CheckCircle2 size={52} className="text-blink" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900">Order placed!</h1>
        <p className="text-gray-600">
          Thank you! Your order has been placed successfully and will be delivered in 8 minutes.
        </p>
        {orderId && (
          <p className="rounded-lg bg-gray-50 px-4 py-2 text-sm text-gray-600">
            Order ID: <span className="font-mono font-semibold text-gray-800">{orderId.slice(0, 8)}</span>
          </p>
        )}
        <div className="mt-4 flex gap-3">
          <a
            href="#/orders"
            className="rounded-xl bg-blink px-6 py-3 text-sm font-bold text-white hover:bg-blink-dark"
          >
            View orders
          </a>
          <a
            href="#/"
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-bold text-gray-700 hover:border-blink hover:text-blink"
          >
            Continue shopping
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-extrabold text-gray-900">Checkout</h1>

      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {/* Step 1: Address */}
          <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
            <div className="flex items-center gap-2">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                step === 'address' ? 'bg-blink text-white' : 'bg-gray-200 text-gray-600'
              }`}>1</span>
              <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
                <MapPin size={18} className="text-blink" /> Delivery address
              </h2>
            </div>

            {step === 'address' ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Input label="Full name" value={address.name} onChange={(v) => setAddress({ ...address, name: v })} />
                <Input label="Phone number" value={address.phone} onChange={(v) => setAddress({ ...address, phone: v })} />
                <Input label="House / Flat" value={address.house} onChange={(v) => setAddress({ ...address, house: v })} />
                <Input label="Street / Area" value={address.street} onChange={(v) => setAddress({ ...address, street: v })} />
                <Input label="City" value={address.city} onChange={(v) => setAddress({ ...address, city: v })} />
                <Input label="Pincode" value={address.pincode} onChange={(v) => setAddress({ ...address, pincode: v.replace(/\D/g, '').slice(0, 6) })} />
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-600">Address type</label>
                  <div className="mt-1 flex gap-2">
                    {['Home', 'Work', 'Other'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setAddress({ ...address, type: t })}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                          address.type === t ? 'border-blink bg-blink-lighter text-blink-dark' : 'border-gray-200 text-gray-700'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="button"
                    disabled={!canProceedAddress}
                    onClick={() => setStep('payment')}
                    className="rounded-xl bg-blink px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blink-dark disabled:bg-gray-200 disabled:text-gray-400"
                  >
                    Continue to payment →
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-600">
                {address.name}, {address.house}, {address.street}, {address.city} - {address.pincode}
              </p>
            )}
          </section>

          {/* Step 2: Payment */}
          {step === 'payment' && (
            <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card animate-fade-in">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blink text-xs font-bold text-white">2</span>
                <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
                  <CreditCard size={18} className="text-blink" /> Payment method
                </h2>
              </div>

              <div className="mt-4 space-y-2">
                {[
                  { id: 'Cash on Delivery', icon: <Banknote size={18} />, desc: 'Pay with cash at delivery' },
                  { id: 'UPI', icon: <Wallet size={18} />, desc: 'Pay via any UPI app' },
                  { id: 'Card', icon: <CreditCard size={18} />, desc: 'Credit / Debit card' },
                ].map((p) => (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${
                      payment === p.id ? 'border-blink bg-blink-lighter' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      className="accent-blink"
                      checked={payment === p.id}
                      onChange={() => setPayment(p.id)}
                    />
                    <span className="text-blink">{p.icon}</span>
                    <span>
                      <span className="block text-sm font-semibold text-gray-900">{p.id}</span>
                      <span className="block text-xs text-gray-500">{p.desc}</span>
                    </span>
                  </label>
                ))}
              </div>

              {payment !== 'Cash on Delivery' && (
                <p className="mt-3 rounded-lg bg-accent-light px-3 py-2 text-xs text-gray-700">
                  💡 This is a demo — no real payment will be processed.
                </p>
              )}

              {error && <p className="mt-3 text-sm text-danger">{error}</p>}

              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={placing}
                className="mt-4 w-full rounded-xl bg-blink py-3 text-sm font-bold text-white transition-colors hover:bg-blink-dark disabled:bg-gray-300"
              >
                {placing ? 'Placing order…' : `Place order · ${formatINR(total)}`}
              </button>
            </section>
          )}
        </div>

        {/* Summary */}
        <div>
          <div className="sticky top-20 rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
            <h2 className="text-base font-bold text-gray-900">Order summary</h2>
            <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
              {lines.map((l) => (
                <div key={l.id} className="flex items-center gap-2 text-sm">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-gray-50">
                    {l.image ? <img src={l.image} alt="" className="h-full w-full object-cover" /> : null}
                  </div>
                  <span className="min-w-0 flex-1 truncate text-gray-700">
                    {l.name} <span className="text-gray-400">×{l.qty}</span>
                  </span>
                  <span className="font-semibold text-gray-900">{formatINR(l.price * l.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-1.5 border-t border-gray-100 pt-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Items ({count})</span><span>{formatINR(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Delivery</span><span>{deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}</span></div>
              {savings > 0 && <div className="flex justify-between text-blink"><span>Savings</span><span>-{formatINR(savings)}</span></div>}
            </div>
            <div className="mt-3 flex justify-between border-t border-gray-100 pt-3 text-base font-extrabold text-gray-900">
              <span>Total</span><span>{formatINR(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="text-xs font-semibold text-gray-600">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blink"
      />
    </div>
  );
}
