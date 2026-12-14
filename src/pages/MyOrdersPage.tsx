import React, { useEffect, useState } from 'react';
import { Package, RotateCcw, Clock } from 'lucide-react';
import { useBawaalStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { bawaalApi, type BawaalOrderRecord } from '../lib/bawaalApi';
import { HexButton, ScallopDivider } from '../components/DesiPrimitives';

export const MyOrdersPage: React.FC = () => {
  const { token, menuItems } = useBawaalStore();
  const { clearCart, addToCart, openCart } = useCart();
  const { navigate } = useRouter();
  const [orders, setOrders] = useState<BawaalOrderRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) {
      setOrders([]);
      return;
    }
    setLoading(true);
    bawaalApi
      .listOrders(token)
      .then((rows) => {
        setOrders(rows || []);
        setError('');
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Unable to load orders.');
      })
      .finally(() => setLoading(false));
  }, [token]);

  const handleReorder = (order: BawaalOrderRecord) => {
    clearCart();
    for (const item of order.order_items || []) {
      const match = menuItems.find(
        (m) =>
          (item.product_id && m.backendProductId === item.product_id) ||
          m.name.toLowerCase() === item.product_name_snapshot.toLowerCase()
      );
      if (match && match.isAvailable === false) continue;
      const portionKey = item.portion_snapshot === 'half' ? 'half' : 'full';
      const unitPrice = match
        ? portionKey === 'half' && match.halfPrice
          ? match.halfPrice
          : match.price
        : Math.round(item.unit_price_paise / 100);
      addToCart({
        id: match?.id || item.product_id || item.product_name_snapshot,
        backendProductId: match?.backendProductId || item.product_id || undefined,
        name: match?.name || item.product_name_snapshot,
        image: match?.image || '/images/food/originals/hero-roll.jpg',
        isVeg: match?.isVeg ?? true,
        portionLabel: portionKey === 'half' ? 'Half Portion' : match?.portion || 'Full Plate',
        portionKey,
        unitPrice,
        quantity: item.quantity,
      });
    }
    openCart();
  };

  return (
    <div className="bg-[#FFF4DF] text-[#191512] min-h-[70vh]">
      <section className="bg-[#D92720] text-[#FFF4DF] py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
            Live Order Tracking • Central Backend
          </div>
          <h1 className="font-poster uppercase text-4xl sm:text-6xl leading-none">
            Your <span className="street-sign-heading">Bawaal Orders</span>
          </h1>
        </div>
      </section>

      <ScallopDivider topColor="#D92720" bottomColor="#FFF4DF" />

      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-6">
        {!token ? (
          <div className="p-8 bg-[#FFF9EE] border-2 border-[#191512] shadow-[5px_5px_0_#191512] text-center space-y-4">
            <Package className="w-10 h-10 mx-auto text-[#D92720]" />
            <h2 className="font-display font-extrabold text-xl uppercase">
              Sign in with OTP to view your orders
            </h2>
            <HexButton variant="red" size="sm" onClick={() => navigate('/profile')}>
              Sign In Now
            </HexButton>
          </div>
        ) : loading ? (
          <p className="font-body text-sm">Loading orders from central backend...</p>
        ) : error ? (
          <p className="text-sm text-[#D92720] font-semibold">{error}</p>
        ) : orders.length === 0 ? (
          <div className="p-8 bg-[#FFF9EE] border-2 border-[#191512] text-center space-y-4">
            <h2 className="font-display font-extrabold text-xl uppercase">No orders placed yet</h2>
            <HexButton variant="yellow" size="sm" onClick={() => navigate('/menu')}>
              Browse Menu
            </HexButton>
          </div>
        ) : (
          orders.map((order) => (
            <article
              key={order.id}
              className="p-5 sm:p-6 bg-[#FFF9EE] border-2 border-[#191512] shadow-[5px_5px_0_#191512] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#191512]/10 pb-3">
                <div>
                  <span className="font-display font-extrabold text-lg text-[#D92720]">
                    {order.order_number}
                  </span>
                  <p className="text-xs text-[#191512]/70 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(order.placed_at).toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FFC928] border border-[#191512] font-display font-extrabold text-xs uppercase">
                    {order.status.replace(/_/g, ' ')}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#164B35] text-[#FFF4DF] font-display font-extrabold text-xs uppercase">
                    {order.payment_status}
                  </span>
                </div>
              </div>

              <ul className="space-y-2 text-sm">
                {(order.order_items || []).map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>
                      {item.quantity}x {item.product_name_snapshot} ({item.portion_snapshot})
                    </span>
                    <span className="font-bold">₹{Math.round(item.line_total_paise / 100)}</span>
                  </li>
                ))}
              </ul>

              {order.order_status_history && order.order_status_history.length > 0 && (
                <div className="pt-2 border-t border-[#191512]/10 text-xs text-[#191512]/75">
                  Latest update: <strong>{order.order_status_history[order.order_status_history.length - 1]?.to_status}</strong>{' '}
                  {order.order_status_history[order.order_status_history.length - 1]?.note}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t-2 border-[#191512]/15">
                <div className="font-display font-extrabold text-lg">
                  Total Paid: <span className="text-[#D92720]">₹{Math.round(order.total_paise / 100)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleReorder(order)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFC928] border-2 border-[#191512] font-display font-extrabold text-xs uppercase cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reorder
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
};
