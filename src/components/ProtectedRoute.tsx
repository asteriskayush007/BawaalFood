import React, { useEffect } from 'react';
import { useBawaalStore } from '../context/StoreContext';
import { useRouter, type AppRoute } from '../context/RouterContext';

interface ProtectedRouteProps {
  routePath: AppRoute;
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ routePath, children }) => {
  const { token } = useBawaalStore();
  const { navigate, setRedirectAfterAuth } = useRouter();

  useEffect(() => {
    if (!token) {
      setRedirectAfterAuth(routePath);
      navigate('/login');
    }
  }, [token, routePath, navigate, setRedirectAfterAuth]);

  if (!token) {
    return null;
  }

  return <>{children}</>;
};
