import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { SellerDashboardPage } from './pages/SellerDashboardPage';
import { SellerRegisterPage } from './pages/SellerRegisterPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AuthPage } from './pages/AuthPage';
import { WishlistPage } from './pages/WishlistPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { GardenBackground } from './components/shared/GardenBackground';
import { HelpPage } from './pages/HelpPage';
import { CheckCircle2 } from 'lucide-react';

function RequireAuth({ children, role }: { children: React.ReactNode; role?: 'customer' | 'seller' | 'admin' }) {
  const { currentUser } = useApp();
  const location = useLocation();

  if (!currentUser) {
    const redirect = `${location.pathname}${location.search}`;
    return <Navigate to={`/auth?redirect=${encodeURIComponent(redirect)}`} replace />;
  }
  if (role && currentUser.role !== role) return <Navigate to="/" replace />;
  return <>{children}</>;
}

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Global Toast notification toast renderer
function ToastRenderer() {
  const { toastMessage } = useApp();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-200">
      <div className="bg-stone-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold border border-stone-800">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="relative isolate min-h-screen">
          <GardenBackground />
          <div className="relative z-10 flex min-h-screen flex-col text-stone-900 selection:bg-emerald-200 selection:text-emerald-950">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<RequireAuth><CheckoutPage /></RequireAuth>} />
                <Route path="/order-confirmation/:id" element={<RequireAuth><OrderConfirmationPage /></RequireAuth>} />
                <Route path="/customer-dashboard" element={<RequireAuth role="customer"><CustomerDashboardPage /></RequireAuth>} />
                <Route path="/seller-dashboard" element={<RequireAuth role="seller"><SellerDashboardPage /></RequireAuth>} />
                <Route path="/seller-register" element={<SellerRegisterPage />} />
                <Route path="/admin-dashboard" element={<RequireAuth role="admin"><AdminDashboardPage /></RequireAuth>} />
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/wishlist" element={<RequireAuth role="customer"><WishlistPage /></RequireAuth>} />
                <Route path="/help" element={<HelpPage />} />
                <Route path="/about" element={<AboutUsPage />} />
              </Routes>
            </main>
            <Footer />
            <ToastRenderer />
          </div>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
