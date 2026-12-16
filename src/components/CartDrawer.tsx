import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  CreditCard,
  Tag,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useBawaalStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { bawaalApi, type BawaalQuoteResponse } from '../lib/bawaalApi';
import { BRAND } from '../data/brand';
import { HexButton, VegBadge } from './DesiPrimitives';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (res: { error?: { description?: string } }) => void) => void;
    };
  }
}

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export const CartDrawer: React.FC = () => {
  const {
    items,
    totalItems,
    totalPrice,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const {
    outletId,
    offers,
    pendingPromoCode,
    setPendingPromoCode,
    razorpayKeyId,
    token,
    customer,
    setAuthSession,
  } = useBawaalStore();
  const { navigate } = useRouter();

  const [customerName, setCustomerName] = useState(customer?.full_name || '');
  const [phone, setPhone] = useState(customer?.phone || '');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [quote, setQuote] = useState<BawaalQuoteResponse | null>(null);
  const [quoteError, setQuoteError] = useState('');

  // Inline real OTP auth inside drawer when customer is not signed in yet
  const [otpPhone, setOtpPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [placedOrderNum, setPlacedOrderNum] = useState<string | null>(null);

  useEffect(() => {
    if (customer?.full_name && !customerName) setCustomerName(customer.full_name);
    if (customer?.phone && !phone) setPhone(customer.phone);
  }, [customer, customerName, phone]);

  useEffect(() => {
    if (pendingPromoCode) {
      setCouponInput(pendingPromoCode);
      setAppliedCoupon(pendingPromoCode);
      setPendingPromoCode('');
    }
  }, [pendingPromoCode, setPendingPromoCode]);

  useEffect(() => {
    let active = true;
    if (!outletId || items.length === 0) {
      setQuote(null);
      setQuoteError('');
      return;
    }
    bawaalApi
      .quoteCart({
        outletId,
        token,
        couponCode: appliedCoupon || null,
        items: items.map((i) => ({
          ...(i.backendProductId ? { productId: i.backendProductId } : {}),
          itemName: i.name,
          quantity: i.quantity,
          plateSize: i.portionKey || 'full',
        })),
      })
      .then((q) => {
        if (!active) return;
        setQuote(q);
        setQuoteError('');
      })
      .catch((err) => {
        if (!active) return;
        setQuote(null);
        setQuoteError(err instanceof Error ? err.message : 'Unable to quote cart.');
      });
    return () => {
      active = false;
    };
  }, [items, outletId, appliedCoupon, token]);

  const handleSendOtp = async () => {
    setCheckoutError('');
    setAuthBusy(true);
    try {
      const normalized = otpPhone.startsWith('+') ? otpPhone.trim() : `+91${otpPhone.trim()}`;
      await bawaalApi.sendCustomerOtp(normalized);
      setOtpPhone(normalized);
      setOtpSent(true);
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : 'Failed to send OTP.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleVerifyOtp = async () => {
    setCheckoutError('');
    setAuthBusy(true);
    try {
      const res = await bawaalApi.verifyCustomerOtp(otpPhone, otpCode.trim());
      setAuthSession(res.accessToken, res.customer, res.loyalty);
      setOtpSent(false);
      setOtpCode('');
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : 'Invalid OTP.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || !token || !outletId) return;
    setCheckoutError('');
    setCheckoutBusy(true);

    try {
      const orderPayload = {
        outletId,
        idempotencyKey: `bwl-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        paymentMethod,
        customerName: customerName.trim(),
        customerPhone: phone.trim(),
        customerEmail: customer?.email || '',
        couponCode: appliedCoupon || null,
        deliveryAddress: { addressLine: address.trim(), city: 'Lucknow' },
        deliveryInstruction: note.trim(),
        items: items.map((i) => ({
          ...(i.backendProductId ? { productId: i.backendProductId } : {}),
          itemName: i.name,
          quantity: i.quantity,
          plateSize: i.portionKey || 'full',
        })),
      };

      const created = await bawaalApi.createOrder(token, orderPayload);

      if (paymentMethod === 'cod' || !created.razorpay) {
        setPlacedOrderNum(created.order.order_number);
        clearCart();
        bawaalApi
          .getProfile(token)
          .then((p) => setAuthSession(token, p.customer, p.loyalty))
          .catch(() => {});
        return;
      }

      const loaded = await loadRazorpay();
      if (!loaded || !window.Razorpay) {
        setCheckoutError('Unable to load Razorpay gateway. Retry or switch to Cash on Delivery.');
        return;
      }

      const rzp = new window.Razorpay({
        key: created.razorpay.keyId || razorpayKeyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: created.razorpay.amountPaise,
        currency: created.razorpay.currency,
        name: BRAND.name,
        description: `Order ${created.order.order_number}`,
        order_id: created.razorpay.orderId,
        handler: async (resp: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verified = await bawaalApi.verifyRazorpayPayment(token, {
              orderId: created.order.id,
              razorpay_order_id: resp.razorpay_order_id,
              razorpay_payment_id: resp.razorpay_payment_id,
              razorpay_signature: resp.razorpay_signature,
            });
            setPlacedOrderNum(verified.order.order_number);
            clearCart();
            bawaalApi
              .getProfile(token)
              .then((p) => setAuthSession(token, p.customer, p.loyalty))
              .catch(() => {});
          } catch (err) {
            setCheckoutError(
              err instanceof Error ? err.message : 'Payment signature verification failed.'
            );
          }
        },
        prefill: { name: customerName, contact: phone },
        theme: { color: '#D92720' },
      });

      rzp.on('payment.failed', (resp) => {
        setCheckoutError(
          `Payment failed: ${resp.error?.description || 'Declined'}. You can retry safely.`
        );
      });
      rzp.open();
    } catch (err) {
      setCheckoutError(err instanceof Error ? err.message : 'Checkout failed. Please try again.');
    } finally {
      setCheckoutBusy(false);
    }
  };

  const subtotalRupees = quote ? Math.round(quote.subtotalPaise / 100) : totalPrice;
  const deliveryRupees = quote ? Math.round(quote.deliveryChargePaise / 100) : 0;
  const taxRupees = quote ? Math.round(quote.taxPaise / 100) : 0;
  const discountRupees = quote ? Math.round(quote.discountPaise / 100) : 0;
  const finalRupees = quote ? Math.round(quote.totalPaise / 100) : totalPrice;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
          className="fixed inset-0 z-50 bg-[#191512]/70 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FFF4DF] text-[#191512] h-full border-l-2 border-[#191512] flex flex-col shadow-[-8px_0_0_#191512]"
          >
            <div className="px-5 py-4 bg-[#D92720] text-[#FFF4DF] border-b-2 border-[#191512] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#FFC928]" />
                <div>
                  <h3 className="font-display font-extrabold text-lg uppercase leading-none">
                    Your Bawaal Bag ({totalItems})
                  </h3>
                  <span className="font-hindi text-xs text-[#FFC928]">बस एक बाइट और!</span>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="w-9 h-9 rounded-xl bg-[#FFC928] text-[#191512] border-2 border-[#191512] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {placedOrderNum ? (
                <div className="p-5 rounded-2xl bg-[#164B35] text-[#FFF4DF] border-2 border-[#191512] space-y-3">
                  <div className="flex items-center gap-2 text-[#FFC928] font-display font-extrabold uppercase text-base">
                    <CheckCircle2 className="w-5 h-5" /> Order Confirmed: {placedOrderNum}
                  </div>
                  <p className="text-xs">
                    Sent straight to Bawaal Food Lucknow kitchen via the central backend!
                  </p>
                  <div className="flex gap-2">
                    <HexButton
                      variant="yellow"
                      size="sm"
                      onClick={() => {
                        setPlacedOrderNum(null);
                        closeCart();
                        navigate('/orders');
                      }}
                    >
                      Track Order
                    </HexButton>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="text-center py-14 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#FFC928] border-2 border-[#191512] flex items-center justify-center shadow-[4px_4px_0_#191512]">
                    <ShoppingBag className="w-7 h-7 text-[#191512]" />
                  </div>
                  <h4 className="font-display font-extrabold text-xl uppercase">
                    Bag Khaali Hai Yaar!
                  </h4>
                  <HexButton
                    variant="yellow"
                    size="sm"
                    onClick={() => {
                      closeCart();
                      navigate('/menu');
                    }}
                  >
                    Explore Menu
                  </HexButton>
                </div>
              ) : (
                <>
                  {/* Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="p-3 rounded-2xl bg-[#FFF9EE] border-2 border-[#191512] shadow-[3px_3px_0_#191512] flex gap-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover border border-[#191512] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <VegBadge isVeg={item.isVeg} size="sm" />
                              <h4 className="font-display font-extrabold text-sm uppercase truncate">
                                {item.name}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#D92720] hover:text-[#191512] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="text-[11px] font-medium text-[#164B35] mt-0.5">
                            {item.portionLabel}
                            {item.styleLabel ? ` • ${item.styleLabel}` : ''}
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <div className="inline-flex items-center gap-2 bg-[#FFF4DF] border border-[#191512] rounded-lg px-2 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, -1)}
                                className="p-0.5 cursor-pointer"
                                aria-label="Decrease"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-display font-extrabold text-xs w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, 1)}
                                className="p-0.5 cursor-pointer"
                                aria-label="Increase"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-display font-extrabold text-sm">
                              ₹{item.unitPrice * item.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Box */}
                  <div className="p-3 rounded-2xl bg-[#FFF9EE] border-2 border-[#191512] space-y-2">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-[#191512]/50" />
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                          placeholder="Promo Code"
                          className="w-full pl-8 pr-2 py-2 text-xs rounded-xl bg-[#FFF4DF] border border-[#191512]"
                        />
                      </div>
                      {appliedCoupon ? (
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedCoupon('');
                            setCouponInput('');
                            setQuoteError('');
                          }}
                          className="px-3 py-2 text-xs font-bold border border-[#191512] rounded-xl cursor-pointer"
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAppliedCoupon(couponInput.trim().toUpperCase())}
                          className="px-4 py-2 bg-[#FFC928] border border-[#191512] rounded-xl font-display font-extrabold text-xs uppercase cursor-pointer"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    {quoteError && <p className="text-[11px] font-bold text-[#D92720]">{quoteError}</p>}
                    {offers.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {offers.map((offer) => (
                          <button
                            key={offer.id}
                            type="button"
                            onClick={() => {
                              setCouponInput(offer.internal_code);
                              setAppliedCoupon(offer.internal_code);
                            }}
                            className={`px-2.5 py-1 rounded-full border text-[10px] font-display font-extrabold uppercase cursor-pointer transition-colors ${
                              appliedCoupon === offer.internal_code
                                ? 'bg-[#164B35] text-[#FFF4DF] border-[#191512]'
                                : 'bg-[#FFF4DF] text-[#191512] border-[#191512] hover:bg-[#FFC928]'
                            }`}
                          >
                            {offer.internal_code}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Server-Calculated Bill Summary */}
                  <div className="p-4 rounded-2xl bg-[#FFC928]/40 border-2 border-[#191512] space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-bold">₹{subtotalRupees}</span>
                    </div>
                    {discountRupees > 0 && (
                      <div className="flex justify-between text-[#164B35] font-bold">
                        <span>Discount ({appliedCoupon})</span>
                        <span>-₹{discountRupees}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Taxes</span>
                      <span className="font-bold">₹{taxRupees}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery</span>
                      <span className="font-bold">
                        {deliveryRupees === 0 ? 'FREE' : `₹${deliveryRupees}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-display font-extrabold uppercase pt-2 border-t border-[#191512]/20">
                      <span>Server Total</span>
                      <span className="text-[#D92720]">₹{finalRupees}</span>
                    </div>
                  </div>

                  {checkoutError && (
                    <div className="p-3 rounded-xl bg-[#D92720]/10 border border-[#D92720] text-[#D92720] text-xs font-semibold">
                      {checkoutError}
                    </div>
                  )}

                  {!token ? (
                    <div className="p-4 rounded-2xl bg-[#FFF9EE] border-2 border-[#191512] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display font-extrabold text-xs uppercase tracking-wider text-[#164B35]">
                          Sign In to Place Order
                        </h4>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              closeCart();
                              navigate('/login');
                            }}
                            className="px-2.5 py-1 bg-[#FFC928] border border-[#191512] rounded-lg font-display font-extrabold text-[10px] uppercase cursor-pointer"
                          >
                            Email Login
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              closeCart();
                              navigate('/register');
                            }}
                            className="px-2.5 py-1 bg-[#FFF4DF] border border-[#191512] rounded-lg font-display font-extrabold text-[10px] uppercase cursor-pointer"
                          >
                            Register
                          </button>
                        </div>
                      </div>
                      {!otpSent ? (
                        <div className="flex gap-2">
                          <input
                            type="tel"
                            value={otpPhone}
                            onChange={(e) => setOtpPhone(e.target.value)}
                            placeholder="+91 mobile number"
                            className="flex-1 px-3 py-2 text-xs rounded-xl bg-[#FFF4DF] border border-[#191512]"
                          />
                          <HexButton
                            type="button"
                            variant="red"
                            size="sm"
                            onClick={() => void handleSendOtp()}
                            disabled={authBusy}
                          >
                            {authBusy ? 'Sending...' : 'Send OTP'}
                          </HexButton>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value)}
                            placeholder="SMS OTP"
                            className="flex-1 px-3 py-2 text-xs rounded-xl bg-[#FFF4DF] border border-[#191512] font-mono"
                          />
                          <HexButton
                            type="button"
                            variant="green"
                            size="sm"
                            onClick={() => void handleVerifyOtp()}
                            disabled={authBusy}
                          >
                            {authBusy ? 'Verifying...' : 'Verify'}
                          </HexButton>
                        </div>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={(e) => void handleCheckout(e)} className="space-y-3 pt-1">
                      <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-[#164B35]">
                        Delivery Details (Lucknow)
                      </h4>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone Number *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm"
                      />
                      <textarea
                        required
                        rows={2}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Delivery Address in Lucknow *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm"
                      />
                      <input
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Kitchen Note (Optional)"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF9EE] border-2 border-[#191512] text-sm"
                      />

                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: 'razorpay', label: 'Pay Online (Razorpay)' },
                            { id: 'cod', label: 'Cash on Delivery' },
                          ] as const
                        ).map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setPaymentMethod(m.id)}
                            className={`py-2 px-2.5 rounded-xl border-2 border-[#191512] font-display font-bold text-[11px] uppercase cursor-pointer ${
                              paymentMethod === m.id
                                ? 'bg-[#191512] text-[#FFC928]'
                                : 'bg-[#FFF9EE] text-[#191512]'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>

                      <HexButton
                        type="submit"
                        variant="green"
                        size="md"
                        className="w-full"
                        disabled={checkoutBusy || !outletId}
                      >
                        <CreditCard className="w-4 h-4 text-[#FFC928]" />
                        {checkoutBusy ? 'Processing...' : `Place Order • ₹${finalRupees}`}
                      </HexButton>
                    </form>
                  )}
                </>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
