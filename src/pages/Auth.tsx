import { useEffect, useState, FormEvent } from 'react';
import { useAuth } from '../lib/auth';
import { useRoute } from '../lib/router';
import { Mail, Lock, AlertCircle } from 'lucide-react';

export default function Auth({ mode }: { mode: 'login' | 'signup' }) {
  const { signIn, signUp, user } = useAuth();
  const route = useRoute();
  const redirect = route.query.get('redirect') ?? '/';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) window.location.hash = `#/${redirect === '/' ? '' : redirect}`;
  }, [user, redirect]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === 'login') await signIn(email, password);
      else await signUp(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6 px-4 py-10 sm:py-16">
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-12 items justify-center rounded-xl bg-blink px-3 font-extrabold text-white">
          blink<span className="text-accent">it</span>
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {mode === 'login' ? 'Sign in to continue shopping' : 'Sign up to get started'}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
        <div>
          <label className="text-xs font-semibold text-gray-600">Email</label>
          <div className="relative mt-1">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blink"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-600">Password</label>
          <div className="relative mt-1">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blink"
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-danger">
            <AlertCircle size={14} /> {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blink py-3 text-sm font-bold text-white transition-colors hover:bg-blink-dark disabled:bg-gray-300"
        >
          {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
        </button>

        <p className="text-center text-sm text-gray-600">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <a
            href={mode === 'login' ? '#/signup' : '#/login'}
            className="font-semibold text-blink hover:underline"
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </a>
        </p>
      </form>

      <p className="text-center text-xs text-gray-400">
        By continuing you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
}
