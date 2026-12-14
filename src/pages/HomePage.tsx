import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORIES,
  COMBO_OFFERS,
  FEATURED_FAVOURITE_IDS,
  type MenuItem,
} from '../data/menu';
import { BRAND } from '../data/brand';
import { useRouter } from '../context/RouterContext';
import { useBawaalStore } from '../context/StoreContext';
import { HexButton, ScallopDivider, VegBadge } from '../components/DesiPrimitives';
import { BawaalLiveOfferBanner } from '../components/LiveOfferShowcase';

interface HomePageProps {
  onSelectDish: (dish: MenuItem) => void;
  onQuickAdd: (dish: MenuItem) => void;
}

const ARCH_SHOWCASE = [
  {
    title: 'Chicken Kathi Roll',
    image: '/images/food/dishes/chicken-kathi-roll.jpg',
    cat: 'ROLLS' as const,
  },
  {
    title: 'Steamed Momos',
    image: '/images/food/dishes/classic-veg-steamed-momos.jpg',
    cat: 'MOMOS' as const,
  },
  {
    title: 'Tandoori Momos',
    image: '/images/food/dishes/tandoori-chicken-momos.jpg',
    cat: 'MOMOS' as const,
  },
  {
    title: 'Drums of Heaven',
    image: '/images/food/dishes/drums-of-heaven.jpg',
    cat: 'CHINESE' as const,
  },
  {
    title: 'Hakka Noodles',
    image: '/images/food/dishes/hakka-noodles.jpg',
    cat: 'RICE & NOODLES' as const,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onSelectDish, onQuickAdd }) => {
  const { navigate } = useRouter();
  const { menuItems } = useBawaalStore();

  const featuredItems = (
    FEATURED_FAVOURITE_IDS.map((id) => menuItems.find((i) => i.id === id)).filter(
      (i): i is MenuItem => Boolean(i)
    ).length > 0
      ? FEATURED_FAVOURITE_IDS.map((id) => menuItems.find((i) => i.id === id)).filter(
          (i): i is MenuItem => Boolean(i)
        )
      : menuItems.slice(0, 6)
  );

  const marqueeRow1 = menuItems.slice(0, 6);
  const marqueeRow2 = menuItems.slice(6, 12).length > 0 ? menuItems.slice(6, 12) : menuItems.slice(0, 6);

  return (
    <div>
      {/* SECTION 1: Intro + Jharokha Arched Strip (Exact Image 3 layout) */}
      <section id="home-intro" className="bg-[#FFF9EE] text-[#191512] pt-8 sm:pt-12 pb-14">
        <BawaalLiveOfferBanner />
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center pt-4">
          <h1 className="font-poster uppercase text-4xl sm:text-6xl lg:text-[74px] leading-[0.95] tracking-tight text-[#191512]">
            {BRAND.heroHeadlineTop}
            <span className="block text-[#D92720]">{BRAND.heroHeadlineBottom}</span>
          </h1>
          <p className="font-hindi text-2xl sm:text-3xl text-[#191512] mt-4">
            खाने में बवाल, स्वाद में कमाल!
          </p>
        </div>

        {/* Edge-to-edge Jharokha Arched Showcase Strip */}
        <div className="mt-10 sm:mt-12 overflow-x-auto no-scrollbar px-4 sm:px-8">
          <div className="max-w-[1440px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {ARCH_SHOWCASE.map((card, idx) => (
              <button
                key={card.title}
                type="button"
                onClick={() => navigate('/menu', { category: card.cat })}
                className={`group relative aspect-[2/3] w-full overflow-hidden cursor-pointer bg-[#191512] ${
                  idx === 4 ? 'hidden lg:block' : ''
                }`}
                style={{ clipPath: 'url(#jharokha-arch)' }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#191512]/90 via-[#191512]/40 to-transparent text-left">
                  <span className="font-display font-bold text-[10px] uppercase tracking-[0.18em] text-[#FFC928]">
                    {card.cat}
                  </span>
                  <div className="font-poster uppercase text-base sm:text-lg text-[#FFF4DF] leading-tight">
                    {card.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Centered Brand Intro Copy + Dual Hex CTAs */}
        <div className="max-w-2xl mx-auto px-4 sm:px-8 text-center mt-10 sm:mt-12 space-y-6">
          <p className="font-body text-base sm:text-lg text-[#191512]/85 leading-relaxed">
            {BRAND.heroSupport}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <HexButton variant="yellow" size="lg" onClick={() => navigate('/menu')}>
              Explore Menu
            </HexButton>
            <HexButton variant="cream" size="lg" onClick={() => navigate('/about')}>
              About Us
            </HexButton>
          </div>
        </div>
      </section>

      <ScallopDivider topColor="#FFF9EE" bottomColor="#FFF4DF" />

      {/* SECTION 2: Asymmetrical Editorial Story Block (My Delhi "Authentically Delhi" style) */}
      <section className="bg-[#FFF4DF] text-[#191512] py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md mx-auto lg:max-w-none desi-frame bg-[#191512] overflow-hidden">
              <img
                src="/images/food/originals/paneer-roll.jpg"
                alt="Freshly made Bawaal Food rolls and chutney"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-poster uppercase text-4xl sm:text-6xl leading-[0.95] tracking-tight">
              Apna Food, <span className="text-[#D92720]">Apna Andaaz!</span>
            </h2>
            <p className="font-hindi text-2xl sm:text-3xl text-[#164B35]">
              शुद्धता की गारंटी • लखनऊ का असली स्वाद
            </p>
            <p className="font-body text-base sm:text-lg text-[#191512]/85 leading-relaxed max-w-xl">
              “{BRAND.about.leadQuote}” — {BRAND.about.paragraphs[0]}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <HexButton variant="red" size="md" onClick={() => navigate('/menu')}>
                Full Menu (57 Dishes)
              </HexButton>
              <HexButton variant="cream" size="md" onClick={() => navigate('/contact')}>
                Visit Kitchen
              </HexButton>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Dual Oppositely Scrolling Dish Marquees (Clean square editorial cards) */}
      <section className="bg-[#FFF4DF] py-8 sm:py-12 overflow-hidden marquee-pause border-y border-[#191512]/15">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 mb-6 flex items-baseline justify-between gap-4">
          <h2 className="font-poster uppercase text-2xl sm:text-4xl tracking-tight">
            Featured <span className="text-[#D92720]">Favourites</span>
          </h2>
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="font-display font-extrabold text-xs uppercase tracking-[0.16em] text-[#D92720] hover:text-[#191512] inline-flex items-center gap-1.5 cursor-pointer"
          >
            All 57 Items <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Editorial Featured Dishes */}
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredItems.map((dish) => (
            <article
              key={dish.id}
              className="group bg-[#FFF9EE] desi-editorial-card flex flex-col"
            >
              <div
                onClick={() => onSelectDish(dish)}
                className="relative aspect-square w-full overflow-hidden border-b-2 border-[#191512] bg-[#191512] cursor-pointer"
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
                    <span className="px-3 py-1 bg-[#D92720] text-[#FFF4DF] border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider">
                      Sold Out
                    </span>
                  </div>
                )}
                {dish.isAvailable !== false && dish.manualStatus === 'low_stock' && (
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 bg-[#FFC928] text-[#191512] border-2 border-[#191512] font-display font-extrabold text-[10px] uppercase tracking-wider shadow-[2px_2px_0_#191512]">
                    Low Stock • Few Left
                  </span>
                )}
                {dish.featuredBadge && (
                  <span
                    className="absolute -top-2 left-3 px-3 py-1.5 bg-[#DF4B1D] text-[#FFF4DF] font-display font-extrabold text-[10px] uppercase tracking-wider -rotate-6"
                    style={{ clipPath: 'url(#scallop-badge)' }}
                  >
                    {dish.featuredBadge}
                  </span>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-[10px] uppercase tracking-[0.16em] text-[#164B35]">
                      {dish.category}
                    </span>
                    <VegBadge isVeg={dish.isVeg} size="sm" />
                  </div>
                  <h3
                    onClick={() => onSelectDish(dish)}
                    className="font-poster uppercase text-xl leading-tight mt-1 group-hover:text-[#D92720] cursor-pointer"
                  >
                    {dish.name}
                  </h3>
                  <p className="font-body text-xs text-[#191512]/75 mt-1.5 line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#191512]/15">
                  <span className="font-poster text-xl text-[#191512]">₹{dish.price}</span>
                  <button
                    type="button"
                    disabled={dish.isAvailable === false}
                    onClick={() =>
                      dish.halfPrice || dish.styleOptions ? onSelectDish(dish) : onQuickAdd(dish)
                    }
                    className={`px-3.5 py-1.5 font-display font-extrabold text-[11px] uppercase tracking-wider transition-colors ${
                      dish.isAvailable === false
                        ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        : 'bg-[#191512] text-[#FFC928] hover:bg-[#D92720] hover:text-[#FFF4DF] cursor-pointer'
                    }`}
                  >
                    {dish.isAvailable === false ? 'Sold Out' : '+ Add'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Row 1 Marquee */}
        <div className="py-3">
          <div className="animate-marquee-left gap-5 pr-5">
            {[...marqueeRow1, ...marqueeRow1].map((item, idx) => (
              <button
                key={`mq1-${item.id}-${idx}`}
                type="button"
                onClick={() => onSelectDish(item)}
                className="relative w-56 sm:w-64 shrink-0 bg-[#FFF9EE] border-2 border-[#191512] text-left cursor-pointer group"
              >
                {item.isSpicy && (
                  <span
                    className="absolute -top-4 left-3 z-20 w-12 h-12 flex items-center justify-center bg-[#DF4B1D] text-[#FFF4DF] font-poster text-[10px] uppercase -rotate-12"
                    style={{ clipPath: 'url(#scallop-badge)' }}
                  >
                    SPICY
                  </span>
                )}
                <div className="aspect-square w-full overflow-hidden border-b-2 border-[#191512]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <span className="font-poster uppercase text-sm truncate">{item.name}</span>
                  <span className="font-poster text-sm text-[#D92720] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Row 2 Marquee */}
        <div className="py-3 mt-2">
          <div className="animate-marquee-right gap-5 pr-5">
            {[...marqueeRow2, ...marqueeRow2].map((item, idx) => (
              <button
                key={`mq2-${item.id}-${idx}`}
                type="button"
                onClick={() => onSelectDish(item)}
                className="relative w-56 sm:w-64 shrink-0 bg-[#FFF9EE] border-2 border-[#191512] text-left cursor-pointer group"
              >
                <div className="aspect-square w-full overflow-hidden border-b-2 border-[#191512]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <span className="font-poster uppercase text-sm truncate">{item.name}</span>
                  <span className="font-poster text-sm text-[#164B35] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: 4 Master Food Categories */}
      <section className="bg-[#FFF9EE] py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-poster uppercase text-3xl sm:text-5xl tracking-tight">
              Chatori <span className="text-[#D92720]">Categories</span>
            </h2>
            <p className="font-hindi text-xl sm:text-2xl text-[#164B35] mt-1">
              रोल्स, मोमोज़, चाइनीज़ या नूडल्स — अपनी पसंदीदा कैटेगरी चुनें
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate('/menu', { category: cat.id })}
                className="group text-left bg-[#FFF4DF] desi-editorial-card overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-[#191512]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 right-2 px-2.5 py-0.5 bg-[#FFC928] text-[#191512] border border-[#191512] font-display font-extrabold text-[11px] uppercase">
                    {cat.count} Items
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="font-hindi text-sm font-bold text-[#D92720]">
                      {cat.hindiName}
                    </div>
                    <h3 className="font-poster uppercase text-2xl leading-tight mt-0.5">
                      {cat.name}
                    </h3>
                    <p className="font-body text-xs text-[#191512]/75 mt-1">
                      {cat.hinglishCopy}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center justify-between text-xs font-display font-extrabold uppercase tracking-wider text-[#164B35] group-hover:text-[#D92720]">
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ScallopDivider topColor="#FFF9EE" bottomColor="#D92720" />

      {/* SECTION 5: Special Combos Spotlight Band */}
      <section className="bg-[#D92720] text-[#FFF4DF] py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-poster uppercase text-3xl sm:text-5xl tracking-tight">
                Deal Aisi, <span className="street-sign-heading">Mood Ban Jaaye!</span>
              </h2>
              <p className="font-hindi text-xl sm:text-2xl text-[#FFC928] mt-1">
                असली कॉम्बो डील्स — कम दाम में पूरा बवाल!
              </p>
            </div>
            <HexButton variant="yellow" size="md" onClick={() => navigate('/combos')}>
              View All 4 Combos
            </HexButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMBO_OFFERS.slice(0, 2).map((combo) => (
              <div
                key={combo.id}
                className="bg-[#FFF4DF] text-[#191512] border-2 border-[#191512] shadow-[6px_6px_0_#191512] flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0 border-b-2 sm:border-b-0 sm:border-r-2 border-[#191512]">
                  <img
                    src={combo.image}
                    alt={combo.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-display font-extrabold uppercase tracking-wider text-[#164B35]">
                      {combo.scheduleTag}
                    </div>
                    <h3 className="font-poster uppercase text-xl leading-snug mt-1">
                      {combo.title}
                    </h3>
                    <p className="font-body text-xs text-[#191512]/80 mt-1.5">
                      {combo.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#191512]/15">
                    <div className="flex items-baseline gap-2">
                      <span className="font-poster text-2xl text-[#D92720]">₹{combo.price}</span>
                      <span className="text-sm line-through text-[#191512]/50">
                        ₹{combo.originalPrice}
                      </span>
                    </div>
                    <HexButton variant="dark" size="sm" onClick={() => navigate('/combos')}>
                      Grab Deal
                    </HexButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
