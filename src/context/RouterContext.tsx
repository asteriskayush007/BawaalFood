import React, { createContext, useContext, useEffect, useState } from 'react';
import { type CategoryId } from '../data/menu';

export type AppRoute =
  | '/'
  | '/menu'
  | '/combos'
  | '/about'
  | '/gallery'
  | '/contact'
  | '/orders'
  | '/profile'
  | '/login'
  | '/register';

interface RouterContextValue {
  route: AppRoute;
  redirectAfterAuth: AppRoute | null;
  setRedirectAfterAuth: (to: AppRoute | null) => void;
  menuCategoryParam: CategoryId | 'ALL';
  navigate: (to: AppRoute, options?: { category?: CategoryId | 'ALL'; focusSearch?: boolean }) => void;
  setMenuCategoryParam: (cat: CategoryId | 'ALL') => void;
  focusSearchRequested: boolean;
  clearFocusSearch: () => void;
}

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/menu',
  '/combos',
  '/about',
  '/gallery',
  '/contact',
  '/orders',
  '/profile',
  '/login',
  '/register',
];

function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES.includes(clean as AppRoute) ? clean : '/') as AppRoute;
}

function parseCategoryFromSearch(search: string): CategoryId | 'ALL' {
  const params = new URLSearchParams(search);
  const cat = params.get('cat');
  if (cat === 'ROLLS' || cat === 'MOMOS' || cat === 'CHINESE' || cat === 'RICE & NOODLES') {
    return cat;
  }
  return 'ALL';
}

const RouterContext = createContext<RouterContextValue | null>(null);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));
  const [redirectAfterAuth, setRedirectAfterAuth] = useState<AppRoute | null>(null);
  const [menuCategoryParam, setMenuCategoryParam] = useState<CategoryId | 'ALL'>(() =>
    parseCategoryFromSearch(window.location.search)
  );
  const [focusSearchRequested, setFocusSearchRequested] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      setMenuCategoryParam(parseCategoryFromSearch(window.location.search));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate: RouterContextValue['navigate'] = (to, options) => {
    const cat = options?.category;
    const url = cat && cat !== 'ALL' && to === '/menu' ? `${to}?cat=${encodeURIComponent(cat)}` : to;
    if (window.location.pathname + window.location.search !== url) {
      window.history.pushState({}, '', url);
    }
    setRoute(to);
    if (cat !== undefined) {
      setMenuCategoryParam(cat);
    } else if (to === '/menu' && route !== '/menu') {
      setMenuCategoryParam('ALL');
    }
    if (options?.focusSearch) {
      setFocusSearchRequested(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <RouterContext.Provider
      value={{
        route,
        redirectAfterAuth,
        setRedirectAfterAuth,
        menuCategoryParam,
        navigate,
        setMenuCategoryParam,
        focusSearchRequested,
        clearFocusSearch: () => setFocusSearchRequested(false),
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}
