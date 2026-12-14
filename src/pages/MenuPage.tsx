import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, Plus, Flame } from 'lucide-react';
import { CATEGORIES, type CategoryId, type MenuItem } from '../data/menu';
import { useRouter } from '../context/RouterContext';
import { useBawaalStore } from '../context/StoreContext';
import { ScallopDivider, VegBadge } from '../components/DesiPrimitives';
import { BawaalLiveOfferBanner } from '../components/LiveOfferShowcase';

type DietaryFilter = 'ALL' | 'VEG' | 'NON-VEG';

interface MenuPageProps {
  onSelectDish: (dish: MenuItem) => void;
  onQuickAdd: (dish: MenuItem) => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ onSelectDish, onQuickAdd }) => {
  const { menuItems } = useBawaalStore();
  const {
    menuCategoryParam,
    setMenuCategoryParam,
    focusSearchRequested,
    clearFocusSearch,
  } = useRouter();
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusSearchRequested) {
      searchRef.current?.focus();
      clearFocusSearch();
    }
  }, [focusSearchRequested, clearFocusSearch]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (menuCategoryParam !== 'ALL' && item.category !== menuCategoryParam) return false;
      if (dietaryFilter === 'VEG' && !item.isVeg) return false;
      if (dietaryFilter === 'NON-VEG' && item.isVeg) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [menuItems, menuCategoryParam, dietaryFilter, searchQuery]);

  const groupedByCategory = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      items: filteredItems.filter((item) => item.category === cat.id),
    })).filter((g) => g.items.length > 0);
  }, [filteredItems]);

  const vegCount = menuItems.filter((i) => i.isVeg).length;
  const nonVegCount = menuItems.filter((i) => !i.isVeg).length;

  return (
    <div className="bg-[#FFF4DF] text-[#191512]">
      {/* Page Header Banner */}
      <section className="bg-[#DF4B1D] text-[#FFF4DF] py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
              Complete Kitchen Menu • {menuItems.length} Dishes
            </div>
            <h1 className="font-poster uppercase text-4xl sm:text-6xl lg:text-7xl leading-none">
              Kya Khane Ka <span className="street-sign-heading">Mann Hai?</span>
            </h1>
            <p className="font-hindi text-xl sm:text-2xl text-[#FFC928] mt-3">
              अपनी क्रेविंग चुनें — 100% ताज़ा, 100% बवाल!
            </p>
          </div>
          <p className="font-body text-sm sm:text-base text-[#FFF4DF]/90 max-w-md">
            Apni craving choose karo! Har dish Lucknow kitchen mein order pe fresh banti hai — Full/Half ya Dry/Gravy options ke saath.
          </p>
        </div>
      </section>

      <ScallopDivider topColor="#DF4B1D" bottomColor="#FFF4DF" />

      <BawaalLiveOfferBanner />

      {/* Controls & Full Menu List */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
        {/* Filter & Search Bar */}
        <div className="bg-[#FFF9EE] border-2 border-[#191512] shadow-[5px_5px_0_#191512] p-4 sm:p-5 mb-12 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-[#191512]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search karo yaar... (Momos, Kathi Roll, Paneer, Hakka)"
                className="w-full pl-10 pr-10 py-2.5 bg-[#FFF4DF] border-2 border-[#191512] font-body text-sm focus:outline-none focus:ring-2 focus:ring-[#D92720]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#191512] text-[#FFF4DF] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Diet Filter */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'ALL', label: `All (${menuItems.length})` },
                  { id: 'VEG', label: `Veg (${vegCount})`, isVeg: true },
                  { id: 'NON-VEG', label: `Non-Veg (${nonVegCount})`, isVeg: false },
                ] as const
              ).map((opt) => {
                const active = dietaryFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDietaryFilter(opt.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#191512] text-[#FFC928]'
                        : 'bg-[#FFF4DF] text-[#191512] hover:bg-[#FFC928]/40'
                    }`}
                  >
                    {'isVeg' in opt && <VegBadge isVeg={opt.isVeg} size="sm" />}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category Tabs (My Delhi underline tab style) */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 border-t border-[#191512]/15">
            <button
              type="button"
              onClick={() => setMenuCategoryParam('ALL')}
              className={`font-poster uppercase text-base sm:text-lg pb-1 border-b-[3px] cursor-pointer transition-colors ${
                menuCategoryParam === 'ALL'
                  ? 'border-[#D92720] text-[#D92720]'
                  : 'border-transparent text-[#191512]/70 hover:text-[#191512]'
              }`}
            >
              All Menu ({menuItems.length})
            </button>

            {CATEGORIES.map((cat) => {
              const active = menuCategoryParam === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setMenuCategoryParam(cat.id as CategoryId)}
                  className={`font-poster uppercase text-base sm:text-lg pb-1 border-b-[3px] cursor-pointer transition-colors ${
                    active
                      ? 'border-[#D92720] text-[#D92720]'
                      : 'border-transparent text-[#191512]/70 hover:text-[#191512]'
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              );
            })}

            <span className="ml-auto font-display font-bold text-xs uppercase tracking-wider text-[#164B35]">
              Showing {filteredItems.length} items
            </span>
          </div>
        </div>

        {/* Grouped Menu Output */}
        {groupedByCategory.length === 0 ? (
          <div className="bg-[#FFF9EE] border-2 border-[#191512] p-12 text-center shadow-[6px_6px_0_#191512]">
            <p className="font-poster uppercase text-3xl">Arre Yaar, Kuch Nahi Mila!</p>
            <p className="font-body text-sm text-[#191512]/75 mt-2">
              No dishes match "{searchQuery}". Clear your search or switch filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setMenuCategoryParam('ALL');
                setDietaryFilter('ALL');
              }}
              className="mt-5 px-6 py-2.5 bg-[#FFC928] border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {groupedByCategory.map(({ category, items }) => (
              <div key={category.id} className="space-y-6">
                {/* Retro Indian Street-Sign Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b-2 border-[#191512] pb-4">
                  <div>
                    <h2 className="font-poster uppercase text-4xl sm:text-5xl street-sign-heading">
                      {category.name}
                    </h2>
                    <p className="font-hindi text-lg sm:text-xl font-bold text-[#164B35] mt-1">
                      {category.hindiName} — {category.hinglishCopy}
                    </p>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-[#191512]/75 max-w-md">
                    {category.description}
                  </p>
                </div>

                {/* Dish Grid */}
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
                >
                  <AnimatePresence mode="popLayout">
                    {items.map((dish) => (
                      <motion.article
                        layout
                        key={dish.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="group bg-[#FFF9EE] desi-editorial-card flex overflow-hidden"
                      >
                        <div
                          onClick={() => onSelectDish(dish)}
                          className="relative w-32 sm:w-36 shrink-0 border-r-2 border-[#191512] bg-[#191512] cursor-pointer overflow-hidden"
                        >
                          <img
                            src={dish.image}
                            alt={dish.name}
                            loading="lazy"
                            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                              dish.isAvailable === false ? 'opacity-45 grayscale' : ''
                            }`}
                          />
                          {dish.isAvailable === false && (
                            <div className="absolute inset-0 bg-[#191512]/45 flex items-center justify-center">
                              <span className="px-2 py-1 bg-[#D92720] text-[#FFF4DF] border border-[#191512] font-display font-extrabold text-[10px] uppercase tracking-wider">
                                Sold Out
                              </span>
                            </div>
                          )}
                          {dish.isAvailable !== false && dish.manualStatus === 'low_stock' && (
                            <span className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-[#FFC928] text-[#191512] border border-[#191512] font-display font-extrabold text-[9px] uppercase tracking-wider">
                              Low Stock
                            </span>
                          )}
                          <div className="absolute top-2 left-2">
                            <VegBadge isVeg={dish.isVeg} size="sm" />
                          </div>
                          {dish.isSpicy && (
                            <span
                              title="Spicy"
                              className="absolute bottom-2 left-2 inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-[#D92720] text-[#FFC928] border border-[#191512] font-display font-extrabold text-[9px] uppercase"
                            >
                              <Flame className="w-2.5 h-2.5" /> Hot
                            </span>
                          )}
                        </div>

                        <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5 min-w-0">
                          <div>
                            <h3
                              onClick={() => onSelectDish(dish)}
                              className="font-poster uppercase text-lg leading-tight group-hover:text-[#D92720] transition-colors cursor-pointer"
                            >
                              {dish.name}
                            </h3>

                            <div className="text-[11px] font-display font-bold uppercase tracking-wider text-[#164B35] mt-1">
                              {dish.portion}
                              {dish.halfPrice ? ` • Half ₹${dish.halfPrice}` : ''}
                              {dish.styleOptions ? ` • ${dish.styleOptions.join(' / ')}` : ''}
                            </div>

                            <p className="font-body text-xs text-[#191512]/75 mt-1.5 line-clamp-2 leading-relaxed">
                              {dish.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#191512]/10">
                            <span className="font-poster text-xl text-[#191512]">
                              ₹{dish.price}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onSelectDish(dish)}
                                className="px-2.5 py-1 bg-[#FFF4DF] border border-[#191512] font-display font-bold text-[10px] uppercase tracking-wider hover:bg-[#FFC928] transition-colors cursor-pointer"
                              >
                                Details
                              </button>
                              <button
                                type="button"
                                disabled={dish.isAvailable === false}
                                onClick={() =>
                                  dish.halfPrice || dish.styleOptions
                                    ? onSelectDish(dish)
                                    : onQuickAdd(dish)
                                }
                                className={`inline-flex items-center gap-1 px-3 py-1 border border-[#191512] font-display font-extrabold text-[10px] uppercase tracking-wider transition-colors ${
                                  dish.isAvailable === false
                                    ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                                    : 'bg-[#D92720] text-[#FFF4DF] hover:bg-[#191512] hover:text-[#FFC928] cursor-pointer'
                                }`}
                              >
                                <Plus className="w-3 h-3" />
                                {dish.isAvailable === false ? 'Sold Out' : 'Add'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
