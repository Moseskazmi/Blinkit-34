import { Link2 } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-24 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-50">
        <Link2 size={40} className="text-gray-300" />
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900">404</h1>
      <p className="text-gray-600">The page you are looking for doesn't exist.</p>
      <a href="#/" className="mt-2 rounded-xl bg-blink px-6 py-3 text-sm font-bold text-white hover:bg-blink-dark">
        Go home
      </a>
    </div>
  );
}
