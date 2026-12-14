import React, { useState } from 'react';
import { ChevronDown, Flame, ShieldCheck, Sparkles, UtensilsCrossed } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useRouter } from '../context/RouterContext';
import { HexButton, ScallopDivider } from '../components/DesiPrimitives';

const PILLAR_ICONS = [Flame, UtensilsCrossed, ShieldCheck, Sparkles];

const FAQS = [
  {
    q: 'Kahan par hai Bawaal Food ka kitchen?',
    a: `Humara kitchen ${BRAND.location.address} par sthit hai. Aap dine-in, takeaway, ya Lucknow delivery ke liye seedha WhatsApp par order kar sakte hain.`,
  },
  {
    q: 'Kitchen timings kya hain?',
    a: `Hum hafte ke saato din (${BRAND.hours.days}) subah ${BRAND.hours.hours} tak fresh khana banate hain.`,
  },
  {
    q: 'Kya Veg aur Non-Veg dono options available hain?',
    a: 'Haan! Humare paas 29 Pure Veg aur 28 Non-Veg dishes hain — Paneer, Chaap, Cheese Corn Momos se leke Chicken Tikka, Seekh Kebab, aur Drums of Heaven tak.',
  },
  {
    q: 'Order kaise aur kis payment method se karein?',
    a: 'Apni dishes Bag mein add karke WhatsApp checkout par bhejein. Payment Cash on Delivery ya UPI / QR on Delivery se ho sakti hai. Kitchen packaging bilkul FREE hai!',
  },
];

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#FFF4DF] text-[#191512]">
      {/* Banner */}
      <section className="bg-[#164B35] text-[#FFF4DF] py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
              Our Story & Kitchen Creed
            </div>
            <h1 className="font-poster uppercase text-4xl sm:text-6xl lg:text-7xl leading-none">
              {BRAND.about.sectionTitle}
            </h1>
            <p className="font-hindi text-xl sm:text-2xl text-[#FFC928] mt-3">
              {BRAND.about.hindiSubtitle}
            </p>
          </div>
          <p className="font-body text-sm sm:text-base text-[#FFF4DF]/90 max-w-md">
            “{BRAND.about.leadQuote}”
          </p>
        </div>
      </section>

      <ScallopDivider topColor="#164B35" bottomColor="#FFF4DF" />

      {/* Editorial 12-Col Story */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md mx-auto lg:max-w-none desi-frame bg-[#191512] overflow-hidden">
              <img
                src="/images/food/originals/hero-roll.jpg"
                alt="Bawaal Food hand-tossed tawa kathi rolls"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <blockquote className="p-5 bg-[#FFF9EE] border-2 border-[#191512] shadow-[6px_6px_0_#D92720] font-desi font-bold text-xl sm:text-2xl text-[#191512]">
              “{BRAND.about.leadQuote}”
            </blockquote>
            <div className="space-y-4 font-body text-base text-[#191512]/85 leading-relaxed">
              {BRAND.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-4">
              <HexButton variant="red" size="md" onClick={() => navigate('/menu')}>
                Explore Full Menu
              </HexButton>
              <HexButton variant="yellow" size="md" onClick={() => navigate('/combos')}>
                Special Combos
              </HexButton>
            </div>
          </div>
        </div>

        {/* 4 Brand Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRAND.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.id}
                className="bg-[#FFF9EE] p-5 desi-editorial-card flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-[#FFC928] border-2 border-[#191512] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-hindi text-sm font-bold text-[#D92720]">
                    {pillar.hindi}
                  </span>
                </div>
                <h2 className="font-poster uppercase text-xl">{pillar.title}</h2>
                <p className="font-body text-xs sm:text-sm text-[#191512]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#191512] text-[#FFF4DF] p-6 sm:p-8 border-2 border-[#191512] shadow-[8px_8px_0_#D92720]">
          {BRAND.metrics.map((m) => (
            <div key={m.label}>
              <div className="font-poster text-3xl sm:text-4xl text-[#FFC928]">{m.value}</div>
              <div className="font-display font-bold text-xs uppercase tracking-wider mt-1">
                {m.label}
              </div>
              <div className="font-body text-xs text-[#FFF4DF]/70 mt-0.5">{m.detail}</div>
            </div>
          ))}
        </div>

        {/* FAQ Accordion (inspired by My Delhi About page) */}
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="text-center mb-6">
            <h2 className="font-poster uppercase text-3xl sm:text-4xl">
              Quick <span className="text-[#D92720]">Questions</span>
            </h2>
            <p className="font-hindi text-lg text-[#164B35] mt-1">अक्सर पूछे जाने वाले सवाल</p>
          </div>
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="bg-[#FFF9EE] border-2 border-[#191512]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-display font-extrabold text-sm sm:text-base uppercase cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-[#D92720]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 font-body text-sm text-[#191512]/80 border-t border-[#191512]/15 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
