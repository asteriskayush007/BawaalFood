import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingBag, Phone, MapPin } from 'lucide-react';
import { BawaalChevronLogo } from './DesiPrimitives';
import { useCart } from '../context/CartContext';
import { useBawaalStore } from '../context/StoreContext';
import { useRouter, type AppRoute } from '../context/RouterContext';
import { BRAND } from '../data/brand';

const ALL_DRAWER_LINKS: { label: string; hindi: string; to: AppRoute }[] = [
  { label: 'Home', hindi: 'होम', to: '/' },
  { label: 'Our Menu', hindi: 'पूरा मेन्यू', to: '/menu' },
  { label: 'Offers & Combos', hindi: 'ऑफर्स व कॉम्बो', to: '/combos' },
  { label: 'My Orders', hindi: 'मेरे ऑर्डर', to: '/orders' },
  { label: 'Account & Profile', hindi: 'प्रोफाइल', to: '/profile' },
  { label: 'Sign In / Register', hindi: 'लॉगिन / रजिस्टर', to: '/login' },
  { label: 'About Us', hindi: 'हमारी कहानी', to: '/about' },
  { label: 'Food Gallery', hindi: 'फूड गैलरी', to: '/gallery' },
  { label: 'Contact & Order', hindi: 'संपर्क करें', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { totalItems, openCart } = useCart();
  const { offers } = useBawaalStore();
  const { route, navigate } = useRouter();

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleGo = (to: AppRoute) => {
    setDrawerOpen(false);
    navigate(to);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FFF4DF] border-b-2 border-[#191512]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14 h-[86px] sm:h-[98px] grid grid-cols-[1fr_auto_1fr] items-center">
          {/* Left Zone: Clean Minimal Hamburger ONLY */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="group w-10 h-10 flex flex-col items-start justify-center gap-[7px] cursor-pointer focus:outline-none"
            >
              <span className="w-7 h-[2.5px] bg-[#191512] group-hover:w-8 transition-all" />
              <span className="w-8 h-[2.5px] bg-[#191512]" />
              <span className="w-6 h-[2.5px] bg-[#191512] group-hover:w-8 transition-all" />
            </button>
          </div>

          {/* Center Zone: Arched BAWAAAL Brand Name ONLY */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => handleGo('/')}
              aria-label="Go to Bawaal Food Home"
              className="relative bg-[#FFF4DF] px-6 pt-2.5 pb-4 translate-y-2.5 cursor-pointer focus:outline-none"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 72%, 50% 100%, 0 72%)',
              }}
            >
              <BawaalChevronLogo />
            </button>
          </div>

          {/* Right Zone: Account + Offers + Bag Icon */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={() => handleGo('/login')}
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-[#FFF9EE] hover:bg-[#FFC928] text-[#191512] border-2 border-[#191512] font-display font-extrabold text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              Account
            </button>
            <button
              type="button"
              onClick={() => handleGo('/combos')}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFC928] hover:bg-[#D92720] hover:text-[#FFF4DF] text-[#191512] border-2 border-[#191512] font-display font-extrabold text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
            >
              Offers {offers.length > 0 ? `(${offers.length})` : ''}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open bag with ${totalItems} items`}
              className="relative w-11 h-11 rounded-full bg-[#F8E9CE] hover:bg-[#FFC928] border-2 border-[#191512] flex items-center justify-center text-[#191512] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={2} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#D92720] text-[#FFF4DF] border border-[#191512] text-[10px] font-extrabold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Chilli Red Nav Overlay */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#D92720] text-[#FFF4DF] flex flex-col justify-between overflow-y-auto"
          >
            <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-10 py-5 flex items-center justify-between border-b border-[#FFF4DF]/20">
              <BawaalChevronLogo light />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-full bg-[#FFF4DF] text-[#191512] border-2 border-[#191512] flex items-center justify-center hover:bg-[#FFC928] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-w-5xl w-full mx-auto px-5 sm:px-10 py-8 flex-1 flex flex-col justify-center gap-3 sm:gap-4">
              {ALL_DRAWER_LINKS.map((link, idx) => {
                const isActive = route === link.to;
                return (
                  <motion.button
                    key={link.to}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + idx * 0.04 }}
                    onClick={() => handleGo(link.to)}
                    className="group flex items-baseline justify-between text-left border-b border-[#FFF4DF]/20 pb-3 cursor-pointer"
                  >
                    <span
                      className={`font-poster uppercase text-4xl sm:text-6xl tracking-tight transition-colors ${
                        isActive
                          ? 'text-[#FFC928]'
                          : 'text-[#FFF4DF] group-hover:text-[#FFC928]'
                      }`}
                    >
                      {link.label}
                    </span>
                    <span className="font-hindi text-base sm:text-xl text-[#FFC928]">
                      {link.hindi}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="bg-[#191512] text-[#FFF4DF] px-5 sm:px-10 py-5">
              <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
                <a
                  href={BRAND.contact.phoneHref}
                  className="inline-flex items-center gap-2 font-bold text-[#FFC928]"
                >
                  <Phone className="w-4 h-4" />
                  {BRAND.contact.phoneDisplay}
                </a>
                <a
                  href={BRAND.location.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[#FFF4DF]/80 hover:text-[#FFC928]"
                >
                  <MapPin className="w-4 h-4 text-[#F07824]" />
                  {BRAND.location.shortAddress}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Sticky Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#D92720] text-[#FFF4DF] border-t-2 border-[#191512] grid grid-cols-3 divide-x divide-[#FFF4DF]/30 text-center">
        <button
          type="button"
          onClick={() => handleGo('/menu')}
          className="py-3 font-display font-extrabold text-xs uppercase tracking-[0.15em] cursor-pointer"
        >
          Menus
        </button>
        <button
          type="button"
          onClick={() => handleGo('/combos')}
          className="py-3 font-display font-extrabold text-xs uppercase tracking-[0.15em] text-[#FFC928] cursor-pointer"
        >
          Combos
        </button>
        <button
          type="button"
          onClick={openCart}
          className="py-3 font-display font-extrabold text-xs uppercase tracking-[0.15em] cursor-pointer"
        >
          {totalItems > 0 ? `Bag (${totalItems})` : 'Order'}
        </button>
      </div>
    </>
  );
};
