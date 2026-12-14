import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Check, Sparkles, Tag, X } from 'lucide-react';
import { useBawaalStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import type { BawaalApplicableOffer } from '../lib/bawaalApi';

const DISMISSED_KEY = 'bawaal_dismissed_offer_popups_v1';

export function formatBawaalOfferLabel(offer: BawaalApplicableOffer): string {
  const kind = String(offer.discount_kind || '').toLowerCase();
  const cap = offer.max_discount_cap_paise
    ? ` up to ₹${Math.round(offer.max_discount_cap_paise / 100)}`
    : '';
  if (kind === 'percentage' && offer.percentage_value) {
    return `${Math.round(Number(offer.percentage_value))}% OFF${cap}`;
  }
  if (
    (kind === 'flat' || kind === 'product_specific') &&
    (offer.flat_amount_paise || offer.product_discount_paise)
  ) {
    const paise = offer.flat_amount_paise || offer.product_discount_paise;
    return `FLAT ₹${Math.round(Number(paise) / 100)} OFF`;
  }
  if (kind === 'bogo') {
    return `BUY ${offer.bogo_buy_qty || 1} GET ${offer.bogo_get_qty || 1} FREE`;
  }
  return offer.name || 'BAWAAL DEAL';
}

function getDismissedSet(): Set<string> {
  try {
    const raw = sessionStorage.getItem(DISMISSED_KEY);
    return new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function addDismissedId(offerId: string) {
  try {
    const set = getDismissedSet();
    set.add(offerId);
    sessionStorage.setItem(DISMISSED_KEY, JSON.stringify(Array.from(set)));
  } catch {
    // ignore storage errors
  }
}

export const BawaalLiveOfferBanner: React.FC<{ onToast?: (msg: string) => void }> = ({
  onToast,
}) => {
  const { offers, setPendingPromoCode } = useBawaalStore();
  const { navigate } = useRouter();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!offers || offers.length === 0) return null;

  const primary = offers[0];
  const minOrder = primary.min_order_paise ? Math.round(primary.min_order_paise / 100) : 0;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(primary.internal_code);
    } catch {
      // ignore clipboard restrictions
    }
    setPendingPromoCode(primary.internal_code);
    setCopiedId(primary.id);
    onToast?.(`Code ${primary.internal_code} applied for checkout!`);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 my-6">
      <div className="bg-[#FFC928] text-[#191512] border-2 border-[#191512] shadow-[5px_5px_0_#D92720] p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#D92720] text-[#FFF4DF] border border-[#191512] font-display font-extrabold text-[10px] uppercase tracking-wider">
            <Sparkles className="w-3 h-3" /> Bawaal Live Offer
          </div>
          <h3 className="font-poster uppercase text-2xl sm:text-3xl leading-none">
            {formatBawaalOfferLabel(primary)} • {primary.name}
          </h3>
          <p className="font-body text-xs sm:text-sm text-[#191512]/85">
            {primary.description || 'Swad aur bachat dono ek saath!'}{' '}
            {minOrder > 0 ? `(Min order ₹${minOrder})` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => void copyCode()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#191512] text-[#FFC928] border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider cursor-pointer hover:bg-[#D92720] hover:text-[#FFF4DF] transition-colors"
          >
            <Tag className="w-3.5 h-3.5" />
            {primary.internal_code}
            {copiedId === primary.id ? (
              <Check className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPendingPromoCode(primary.internal_code);
              navigate('/combos');
            }}
            className="px-4 py-2 bg-[#FFF4DF] text-[#191512] border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider hover:bg-white cursor-pointer"
          >
            All Offers ({offers.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setPendingPromoCode(primary.internal_code);
              navigate('/menu');
            }}
            className="px-4 py-2 bg-[#D92720] text-[#FFF4DF] border-2 border-[#191512] font-display font-extrabold text-xs uppercase tracking-wider hover:bg-[#191512] hover:text-[#FFC928] cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export const BawaalLiveOfferPopup: React.FC<{ onToast?: (msg: string) => void }> = ({
  onToast,
}) => {
  const { offers, setPendingPromoCode } = useBawaalStore();
  const { navigate } = useRouter();
  const [version, setVersion] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPreloaderDone(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    setVersion((v) => v + 1);
  }, [offers]);

  const activeOffer = useMemo(() => {
    if (!preloaderDone) return null;
    const dismissed = getDismissedSet();
    return (offers || []).find((o) => !dismissed.has(o.id)) || null;
  }, [offers, version, preloaderDone]);

  if (!activeOffer) return null;

  const minOrder = activeOffer.min_order_paise
    ? Math.round(activeOffer.min_order_paise / 100)
    : 0;

  const dismiss = () => {
    addDismissedId(activeOffer.id);
    setVersion((v) => v + 1);
  };

  const applyAndOrder = async () => {
    try {
      await navigator.clipboard.writeText(activeOffer.internal_code);
    } catch {
      // ignore clipboard errors
    }
    setPendingPromoCode(activeOffer.internal_code);
    onToast?.(`Code ${activeOffer.internal_code} applied! Cart me automatic lag jayega.`);
    addDismissedId(activeOffer.id);
    setVersion((v) => v + 1);
    navigate('/menu');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#191512]/70 backdrop-blur-xs p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          className="relative w-full max-w-md bg-[#FFF4DF] text-[#191512] border-2 border-[#191512] shadow-[8px_8px_0_#D92720] overflow-hidden"
        >
          <div className="bg-[#D92720] text-[#FFF4DF] px-6 py-5 border-b-2 border-[#191512]">
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close offer"
              className="absolute top-3.5 right-3.5 w-8 h-8 bg-[#191512] text-[#FFC928] flex items-center justify-center border border-[#FFF4DF]/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#FFC928] text-[#191512] border border-[#191512] font-display font-extrabold text-[10px] uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3" /> Bawaal Special Deal
            </div>
            <h3 className="font-poster uppercase text-3xl leading-none">
              {formatBawaalOfferLabel(activeOffer)}
            </h3>
            <p className="font-display font-bold text-sm text-[#FFC928] mt-1">
              {activeOffer.name}
            </p>
          </div>

          <div className="p-6 space-y-4">
            <p className="font-body text-sm text-[#191512]/80">
              {activeOffer.description ||
                'Fresh rolls, momos aur tandoori specials pe bada discount!'}
            </p>

            <div className="flex items-center justify-between bg-[#FFC928] border-2 border-dashed border-[#191512] px-4 py-3">
              <div>
                <p className="font-display font-bold text-[10px] uppercase tracking-wider text-[#191512]/70">
                  Promo Code
                </p>
                <p className="font-poster text-2xl tracking-wider text-[#191512]">
                  {activeOffer.internal_code}
                </p>
              </div>
              {minOrder > 0 && (
                <span className="px-2.5 py-1 bg-[#FFF4DF] border border-[#191512] font-display font-bold text-xs">
                  Min ₹{minOrder}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => void applyAndOrder()}
                className="flex-1 py-3 px-4 bg-[#191512] text-[#FFC928] hover:bg-[#D92720] hover:text-[#FFF4DF] font-display font-extrabold text-xs uppercase tracking-wider border-2 border-[#191512] cursor-pointer transition-colors"
              >
                Copy Code &amp; Order
              </button>
              <button
                type="button"
                onClick={dismiss}
                className="py-3 px-4 bg-[#FFF9EE] text-[#191512] border-2 border-[#191512] font-display font-extrabold text-xs uppercase cursor-pointer"
              >
                Later
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
