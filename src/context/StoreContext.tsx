import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  bawaalApi,
  type BawaalApplicableOffer,
  type BawaalCustomerProfile,
} from '../lib/bawaalApi';
import {
  MENU_ITEMS as FALLBACK_MENU,
  CATEGORIES as FALLBACK_CATEGORIES,
  type CategoryId,
  type MenuItem,
} from '../data/menu';

export interface HydratedMenuItem extends MenuItem {
  backendProductId?: string;
  isAvailable?: boolean;
}

interface StoreContextValue {
  menuItems: HydratedMenuItem[];
  categories: typeof FALLBACK_CATEGORIES;
  offers: BawaalApplicableOffer[];
  outletId: string | null;
  razorpayKeyId: string;
  isBackendSynced: boolean;
  pendingPromoCode: string;
  setPendingPromoCode: (code: string) => void;
  token: string | null;
  customer: BawaalCustomerProfile | null;
  loyalty: { completedInCycle: number; isNinthOrderFree: boolean } | null;
  setAuthSession: (
    token: string,
    customer: BawaalCustomerProfile,
    loyalty?: { completedInCycle: number; isNinthOrderFree: boolean } | null
  ) => void;
  logout: () => void;
  refreshCatalog: () => Promise<void>;
}

const AUTH_STORAGE_KEY = 'bawaal_customer_auth_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

function mapCategorySlug(name: string): CategoryId {
  const up = name.toUpperCase();
  if (up.includes('MOMO')) return 'MOMOS';
  if (up.includes('RICE') || up.includes('NOODLE')) return 'RICE & NOODLES';
  if (up.includes('CHINESE') || up.includes('STARTER') || up.includes('GRAVY')) return 'CHINESE';
  return 'ROLLS';
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menuItems, setMenuItems] = useState<HydratedMenuItem[]>(FALLBACK_MENU);
  const [offers, setOffers] = useState<StoreContextValue['offers']>([]);
  const [outletId, setOutletId] = useState<string | null>(null);
  const [razorpayKeyId, setRazorpayKeyId] = useState(
    (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined) || ''
  );
  const [isBackendSynced, setIsBackendSynced] = useState(false);
  const [pendingPromoCode, setPendingPromoCode] = useState('');

  const [token, setToken] = useState<string | null>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null') as {
        token?: string;
      } | null;
      return saved?.token || null;
    } catch {
      return null;
    }
  });
  const [customer, setCustomer] = useState<BawaalCustomerProfile | null>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || 'null') as {
        customer?: BawaalCustomerProfile;
      } | null;
      return saved?.customer || null;
    } catch {
      return null;
    }
  });
  const [loyalty, setLoyalty] = useState<StoreContextValue['loyalty']>(null);

  const setAuthSession = (
    nextToken: string,
    nextCustomer: BawaalCustomerProfile,
    nextLoyalty?: StoreContextValue['loyalty']
  ) => {
    setToken(nextToken);
    setCustomer(nextCustomer);
    if (nextLoyalty) setLoyalty(nextLoyalty);
    try {
      localStorage.setItem(
        AUTH_STORAGE_KEY,
        JSON.stringify({ token: nextToken, customer: nextCustomer })
      );
    } catch {
      // ignore storage errors
    }
  };

  const logout = () => {
    setToken(null);
    setCustomer(null);
    setLoyalty(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const refreshCatalog = async () => {
    try {
      const cfg = await bawaalApi.fetchBrandConfig();
      const activeOutlet = cfg.outlets?.[0] || null;
      setOutletId(activeOutlet?.id || null);
      if (cfg.payment?.publicKeyId) {
        setRazorpayKeyId(cfg.payment.publicKeyId);
      }

      const [menuRes, offersRes] = await Promise.all([
        bawaalApi.fetchMenu(activeOutlet?.id || null),
        bawaalApi.fetchApplicableOffers(activeOutlet?.id || null),
      ]);

      const catById = new Map(menuRes.categories.map((c) => [c.id, c.name]));
      if (menuRes.products.length > 0) {
        const mapped: HydratedMenuItem[] = menuRes.products.map((p) => {
          const half = p.variants.find((v) => v.portion_key === 'half');
          const full = p.variants.find((v) => v.portion_key === 'full') || p.variants[0];
          const catName = catById.get(p.category_id) || 'ROLLS';
          return {
            id: p.id,
            backendProductId: p.id,
            name: p.name,
            category: mapCategorySlug(catName),
            isVeg: p.is_veg,
            portion: full?.label || 'Full Plate',
            price: full ? Math.round(full.price_paise / 100) : 0,
            ...(half ? { halfPrice: Math.round(half.price_paise / 100) } : {}),
            description: p.description || '',
            image: p.image_url || '/images/food/originals/hero-roll.jpg',
            isSpicy: p.is_spicy,
            isAvailable: p.is_available !== false && p.manual_status !== 'sold_out',
            manualStatus:
              p.manual_status ||
              (p.is_available === false ? 'sold_out' : 'in_stock'),
          };
        });
        setMenuItems(mapped);
      }

      setOffers(offersRes || []);
      setIsBackendSynced(true);
    } catch {
      setIsBackendSynced(false);
    }
  };

  useEffect(() => {
    void refreshCatalog();
    const handleFocus = () => {
      void refreshCatalog();
    };
    window.addEventListener('focus', handleFocus);
    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void refreshCatalog();
      }
    }, 15000);
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (!token) return;
    bawaalApi
      .getProfile(token)
      .then((res) => {
        setCustomer(res.customer);
        setLoyalty(res.loyalty);
      })
      .catch(() => {
        logout();
      });
  }, [token]);

  return (
    <StoreContext.Provider
      value={{
        menuItems,
        categories: FALLBACK_CATEGORIES,
        offers,
        outletId,
        razorpayKeyId,
        isBackendSynced,
        pendingPromoCode,
        setPendingPromoCode,
        token,
        customer,
        loyalty,
        setAuthSession,
        logout,
        refreshCatalog,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useBawaalStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useBawaalStore must be used within StoreProvider');
  return ctx;
};
