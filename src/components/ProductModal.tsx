import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Flame } from 'lucide-react';
import { type MenuItem } from '../data/menu';
import { HexButton, VegBadge } from './DesiPrimitives';
import { useCart } from '../context/CartContext';

interface ProductModalProps {
  dish: MenuItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ dish, onClose }) => {
  const { addToCart, openCart } = useCart();
  const [portion, setPortion] = useState<'Full' | 'Half'>('Full');
  const [style, setStyle] = useState<string>('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (dish) {
      setPortion('Full');
      setStyle(dish.styleOptions ? dish.styleOptions[0] : '');
      setQty(1);
    }
  }, [dish]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (dish) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [dish, onClose]);

  if (!dish) return null;

  const activePrice = portion === 'Half' && dish.halfPrice ? dish.halfPrice : dish.price;
  const portionLabel =
    portion === 'Half' && dish.halfPrice ? 'Half Portion' : dish.portion;

  const handleAdd = () => {
    if ((dish as { isAvailable?: boolean }).isAvailable === false) return;
    addToCart({
      id: dish.id,
      backendProductId: (dish as { backendProductId?: string }).backendProductId,
      name: dish.name,
      image: dish.image,
      isVeg: dish.isVeg,
      portionLabel,
      portionKey: portion === 'Half' && dish.halfPrice ? 'half' : 'full',
      styleLabel: style || undefined,
      unitPrice: activePrice,
      quantity: qty,
    });
    onClose();
    openCart();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#191512]/75 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 24 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl bg-[#FFF4DF] text-[#191512] border-2 border-[#191512] shadow-[10px_10px_0_#191512] overflow-hidden max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product modal"
            className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#FFC928] text-[#191512] border-2 border-[#191512] shadow-[2px_2px_0_#191512] flex items-center justify-center hover:bg-[#D92720] hover:text-[#FFF4DF] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Dish Photo */}
          <div className="relative h-56 sm:h-64 w-full bg-[#191512] border-b-2 border-[#191512] shrink-0">
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4DF] border-2 border-[#191512] font-display font-extrabold text-xs uppercase">
                <VegBadge isVeg={dish.isVeg} size="sm" />
                {dish.isVeg ? 'Pure Veg' : 'Non-Veg'}
              </span>
              {dish.isAvailable !== false && dish.manualStatus === 'low_stock' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFC928] text-[#191512] border-2 border-[#191512] font-display font-extrabold text-xs uppercase">
                  Low Stock • Few Left
                </span>
              )}
              {dish.isSpicy && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D92720] text-[#FFC928] border-2 border-[#191512] font-display font-extrabold text-xs uppercase">
                  <Flame className="w-3.5 h-3.5" /> Spicy
                </span>
              )}
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
            <div>
              <div className="text-xs font-display font-extrabold uppercase tracking-widest text-[#D92720]">
                {dish.category} • {dish.portion}
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight mt-1">
                {dish.name}
              </h3>
              <p className="font-body text-sm text-[#191512]/80 mt-2 leading-relaxed">
                {dish.description}
              </p>
            </div>

            {/* Portion Selector (if Half available) */}
            {dish.halfPrice && (
              <div className="space-y-2">
                <label className="block font-display font-extrabold text-xs uppercase tracking-wider text-[#164B35]">
                  Select Portion (Size Chuno)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPortion('Full')}
                    className={`p-3 rounded-2xl border-2 border-[#191512] text-left transition-all cursor-pointer ${
                      portion === 'Full'
                        ? 'bg-[#FFC928] shadow-[3px_3px_0_#191512]'
                        : 'bg-[#FFF9EE] hover:bg-[#FFC928]/30'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs uppercase">
                      Full ({dish.portion})
                    </div>
                    <div className="font-display font-extrabold text-lg text-[#D92720]">
                      ₹{dish.price}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPortion('Half')}
                    className={`p-3 rounded-2xl border-2 border-[#191512] text-left transition-all cursor-pointer ${
                      portion === 'Half'
                        ? 'bg-[#FFC928] shadow-[3px_3px_0_#191512]'
                        : 'bg-[#FFF9EE] hover:bg-[#FFC928]/30'
                    }`}
                  >
                    <div className="font-display font-extrabold text-xs uppercase">
                      Half Portion
                    </div>
                    <div className="font-display font-extrabold text-lg text-[#D92720]">
                      ₹{dish.halfPrice}
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Style / Preparation Options */}
            {dish.styleOptions && dish.styleOptions.length > 0 && (
              <div className="space-y-2">
                <label className="block font-display font-extrabold text-xs uppercase tracking-wider text-[#164B35]">
                  Style / Preparation
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {dish.styleOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setStyle(opt)}
                      className={`px-4 py-2 rounded-xl border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider cursor-pointer ${
                        style === opt
                          ? 'bg-[#164B35] text-[#FFC928] shadow-[3px_3px_0_#191512]'
                          : 'bg-[#FFF9EE] text-[#191512] hover:bg-[#FFC928]/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t-2 border-[#191512]/15">
              <div className="inline-flex items-center justify-between bg-[#FFF9EE] border-2 border-[#191512] rounded-xl px-3 py-2 gap-4">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-lg bg-[#FFF4DF] border border-[#191512] flex items-center justify-center hover:bg-[#FFC928] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-display font-extrabold text-lg w-6 text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-lg bg-[#FFF4DF] border border-[#191512] flex items-center justify-center hover:bg-[#FFC928] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <HexButton
                variant="red"
                size="md"
                className="flex-1"
                onClick={handleAdd}
                disabled={(dish as { isAvailable?: boolean }).isAvailable === false}
              >
                <ShoppingBag className="w-4 h-4" />
                {(dish as { isAvailable?: boolean }).isAvailable === false
                  ? 'Sold Out'
                  : `Cart Mein Daalo • ₹${activePrice * qty}`}
              </HexButton>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
