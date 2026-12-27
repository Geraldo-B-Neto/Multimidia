import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CartItem, Product } from './types';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage }))
);
const ProductPage = lazy(() =>
  import('./pages/ProductPage').then((m) => ({ default: m.ProductPage }))
);
const BioPage = lazy(() => import('./pages/BioPage').then((m) => ({ default: m.BioPage })));

const CART_STORAGE_KEY = 'multimidia_cart_v1';

interface ToastState {
  id: number;
  productName: string;
  variant: string | null;
  quantity: number;
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item?.product?.id) && typeof item.quantity === 'number' && item.quantity > 0
    );
  } catch {
    return [];
  }
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0A0A0A]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#FF6B00] border-t-transparent" />
    </div>
  );
}

function AppShell() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const showAddedToast = (productName: string, variant: string | null, quantity: number) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({
      id: Date.now(),
      productName,
      variant,
      quantity,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3600);
  };

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    variant: string | null = product.options?.values?.[0] ?? null
  ) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && (item.variant ?? null) === variant
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && (item.variant ?? null) === variant
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, variant, quantity }];
    });
    showAddedToast(product.name, variant, quantity);
  };

  const handleUpdateQuantity = (
    productId: string,
    variant: string | null | undefined,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && (item.variant ?? null) === (variant ?? null)
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variant: string | null | undefined) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && (item.variant ?? null) === (variant ?? null))
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <>
      <ScrollHandler />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                cartCount={totalCartItems}
                onOpenCart={() => setIsCartOpen(true)}
                onAddToCart={(p) => handleAddToCart(p)}
              />
            }
          />
          <Route
            path="/catalogo"
            element={
              <CatalogPage
                cartCount={totalCartItems}
                onOpenCart={() => setIsCartOpen(true)}
                onAddToCart={(p) => handleAddToCart(p)}
              />
            }
          />
          <Route
            path="/produto/:slug"
            element={
              <ProductPage
                cartCount={totalCartItems}
                onOpenCart={() => setIsCartOpen(true)}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/sobre"
            element={
              <BioPage
                cartCount={totalCartItems}
                onOpenCart={() => setIsCartOpen(true)}
              />
            }
          />
          <Route path="/bio" element={<Navigate to="/sobre" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Add-to-Cart Confirmation Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2"
          >
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FF6B00]/50 bg-[#141414] px-4 py-3.5 text-white shadow-2xl">
              <div className="flex min-w-0 items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FF6B00]" />
                <div className="min-w-0">
                  <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
                    Adicionado ao carrinho
                  </p>
                  <p className="truncate text-xs font-medium text-neutral-200">
                    {toast.quantity > 1 ? `${toast.quantity}x ` : ''}
                    {toast.productName}
                    {toast.variant ? ` • ${toast.variant}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setToast(null);
                    setIsCartOpen(true);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#FF6B00] px-3 py-1.5 font-display text-xs font-extrabold text-black transition hover:bg-[#FF7E21]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Ver</span>
                </button>
                <button
                  type="button"
                  onClick={() => setToast(null)}
                  aria-label="Fechar aviso"
                  className="cursor-pointer rounded-full p-1 text-neutral-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
