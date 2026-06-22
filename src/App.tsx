import { useRouter } from './lib/router';
import { AuthProvider } from './lib/auth';
import { CartProvider } from './lib/cart';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import CategoryPage from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Search from './pages/Search';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Orders from './pages/Orders';
import NotFound from './pages/NotFound';

function Router() {
  const { route } = useRouter();
  const [first, second, ...rest] = route.segments;

  if (!first) return <Home />;

  switch (first) {
    case 'category':
      return second ? <CategoryPage slug={second} /> : <Home />;
    case 'product':
      return second ? <ProductDetail slug={second} /> : <NotFound />;
    case 'search':
      return <Search query={route.query.get('q') ?? ''} />;
    case 'cart':
      return <Cart />;
    case 'checkout':
      return <Checkout />;
    case 'login':
      return <Auth mode="login" />;
    case 'signup':
      return <Auth mode="signup" />;
    case 'orders':
      return <Orders />;
    default:
      void rest;
      return <NotFound />;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 bg-cream">
            <Router />
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
