import React from 'react';
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { BRAND } from '../data/brand';
import { useRouter, type AppRoute } from '../context/RouterContext';
import { BawaalChevronLogo, ScallopDivider } from './DesiPrimitives';

const FOOTER_LINKS: { label: string; to: AppRoute }[] = [
  { label: 'Home', to: '/' },
  { label: 'Our Menu (57 Dishes)', to: '/menu' },
  { label: 'Special Combos', to: '/combos' },
  { label: 'About Us', to: '/about' },
  { label: 'Food Gallery', to: '/gallery' },
  { label: 'Contact & Order', to: '/contact' },
];

export const Footer: React.FC<{ topBg?: string }> = ({ topBg = '#FFF4DF' }) => {
  const { navigate } = useRouter();

  return (
    <footer className="relative bg-[#191512] text-[#FFF4DF] pb-16 md:pb-0">
      <ScallopDivider topColor={topBg} bottomColor="#191512" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FFF4DF]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BawaalChevronLogo light />
            <p className="font-poster uppercase text-2xl sm:text-3xl text-[#FFC928] tracking-tight">
              “{BRAND.primaryTagline}”
            </p>
            <p className="font-hindi text-lg text-[#F07824] font-semibold">
              खाते रहो, मुस्कुराते रहो!
            </p>
            <p className="font-body text-sm text-[#FFF4DF]/75 leading-relaxed max-w-md">
              Hand-rolled flaky parathas, bamboo-steamed momos, and roaring wok Chinese specialities crafted fresh every day in LDA Colony, Lucknow.
            </p>
          </div>

          {/* Pages Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-[0.2em] text-[#FFC928]">
              Pages
            </h4>
            <ul className="space-y-2 text-sm font-display font-bold uppercase tracking-wide">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <button
                    type="button"
                    onClick={() => navigate(item.to)}
                    className="text-[#FFF4DF]/85 hover:text-[#FFC928] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-extrabold text-xs uppercase tracking-[0.2em] text-[#FFC928]">
              Kitchen & Ordering
            </h4>

            <div className="space-y-3 text-sm text-[#FFF4DF]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F07824] shrink-0 mt-1" />
                <a
                  href={BRAND.location.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FFC928] transition-colors"
                >
                  {BRAND.location.address}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFC928] shrink-0" />
                <a
                  href={BRAND.contact.phoneHref}
                  className="font-bold hover:text-[#FFC928] transition-colors"
                >
                  {BRAND.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#7E8E4F] shrink-0" />
                <span>
                  {BRAND.hours.days}: {BRAND.hours.hours}
                </span>
              </div>

              <div className="pt-2">
                <a
                  href={BRAND.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D92720] text-[#FFF4DF] border-2 border-[#FFC928] font-display font-extrabold text-xs uppercase tracking-wider hover:bg-[#FFC928] hover:text-[#191512] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF4DF]/65">
          <div>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </div>
          <div className="font-desi font-semibold text-[#FFC928]">
            Khate Raho, Muskurate Raho! • Lucknow, UP
          </div>
        </div>
      </div>
    </footer>
  );
};
