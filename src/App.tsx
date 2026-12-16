import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CartProvider, useCart } from './context/CartContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { StoreProvider } from './context/StoreContext';
import { GlobalSvgDefs } from './components/DesiPrimitives';
import { LucknowPreloader } from './components/LucknowPreloader';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { BawaalLiveOfferPopup } from './components/LiveOfferShowcase';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { CombosPage } from './pages/CombosPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { MyOrdersPage } from './pages/MyOrdersPage';
import { ProfilePage } from './pages/ProfilePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { type MenuItem } from './data/menu';

const BawaalAppContent: React.FC = () => {
  const { addToCart, openCart } = useCart();
  const { route } = useRouter();
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleQuickAdd = (dish: MenuItem) => {
    if ((dish as { isAvailable?: boolean }).isAvailable === false) {
      showToast(`${dish.name} is currently Sold Out!`);
      return;
    }
    addToCart({
      id: dish.id,
      backendProductId: (dish as { backendProductId?: string }).backendProductId,
      name: dish.name,
      image: dish.image,
      isVeg: dish.isVeg,
      portionLabel: dish.portion,
      portionKey: 'full',
      styleLabel: dish.styleOptions ? dish.styleOptions[0] : undefined,
      unitPrice: dish.price,
      quantity: 1,
    });
    showToast(`${dish.name} added to your Bawaal Bag!`);
  };

  const footerTopColor = route === '/' ? '#D92720' : '#FFF4DF';

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4DF] text-[#191512] overflow-x-clip">
      <LucknowPreloader />
      <GlobalSvgDefs />

      {/* On Home (/), render full-viewport poster Hero ABOVE the sticky Header (My Delhi layout) */}
      {route === '/' && <HeroSection />}

      {/* Sticky 3-zone Cream Header */}
      <Navbar />

      <main className="flex-1 w-full min-w-0">
        {route === '/' && (
          <HomePage onSelectDish={setActiveDish} onQuickAdd={handleQuickAdd} />
        )}
        {route === '/menu' && (
          <MenuPage onSelectDish={setActiveDish} onQuickAdd={handleQuickAdd} />
        )}
        {route === '/combos' && <CombosPage />}
        {route === '/about' && <AboutPage />}
        {route === '/gallery' && <GalleryPage />}
        {route === '/contact' && <ContactPage />}
        {route === '/login' && <LoginPage />}
        {route === '/register' && <RegisterPage />}
        {route === '/orders' && (
          <ProtectedRoute routePath="/orders">
            <MyOrdersPage />
          </ProtectedRoute>
        )}
        {route === '/profile' && (
          <ProtectedRoute routePath="/profile">
            <ProfilePage />
          </ProtectedRoute>
        )}
      </main>

      <Footer topBg={footerTopColor} />

      <ProductModal dish={activeDish} onClose={() => setActiveDish(null)} />
      <CartDrawer />
      <BawaalLiveOfferPopup onToast={showToast} />

      {/* Quick-Add Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-16 md:bottom-6 right-4 sm:right-6 z-40 bg-[#191512] text-[#FFF4DF] border-2 border-[#FFC928] shadow-[5px_5px_0_#D92720] px-4 py-3 flex items-center gap-3 max-w-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-[#FFC928] shrink-0" />
            <span className="font-display font-bold text-xs sm:text-sm">{toastMsg}</span>
            <button
              type="button"
              onClick={openCart}
              className="px-2.5 py-1 bg-[#FFC928] text-[#191512] font-display font-extrabold text-[11px] uppercase shrink-0 cursor-pointer"
            >
              View Bag
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <CartProvider>
          <BawaalAppContent />
        </CartProvider>
      </StoreProvider>
    </RouterProvider>
  );
}

export default App;
