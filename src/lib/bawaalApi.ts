export const BAWAAL_BRAND_SLUG =
  ((import.meta.env.VITE_BRAND_SLUG as string | undefined)?.trim() || 'bawaal') as string;

const CENTRAL_PROD_BACKEND_URL = 'https://biryani-heritage-takeaway-website.onrender.com';
const configuredBackendUrl =
  (import.meta.env.VITE_BACKEND_URL as string | undefined)?.trim().replace(/\/+$/, '') || '';
const BACKEND_URL =
  configuredBackendUrl ||
  (import.meta.env.PROD ? CENTRAL_PROD_BACKEND_URL : 'http://localhost:5001');

export interface BawaalBackendVariant {
  id: string;
  portion_key: 'half' | 'full' | 'single';
  label: string;
  price_paise: number;
  original_price_paise?: number | null;
}

export interface BawaalBackendProduct {
  id: string;
  category_id: string;
  sku: string;
  name: string;
  description: string;
  is_veg: boolean;
  image_url: string | null;
  is_bestseller: boolean;
  is_spicy: boolean;
  is_available: boolean;
  manual_status: string;
  variants: BawaalBackendVariant[];
}

export interface BawaalApplicableOffer {
  id: string;
  internal_code: string;
  name: string;
  description: string;
  discount_kind?: string;
  percentage_value?: number | null;
  flat_amount_paise?: number | null;
  product_discount_paise?: number | null;
  bogo_buy_qty?: number | null;
  bogo_get_qty?: number | null;
  max_discount_cap_paise?: number | null;
  min_order_paise: number;
  end_date?: string;
}

export interface BawaalQuoteResponse {
  brandSlug: string;
  outletId: string;
  subtotalPaise: number;
  taxPaise: number;
  deliveryChargePaise: number;
  discountPaise: number;
  totalPaise: number;
  appliedOffer?: { id: string; internalCode: string; name: string } | null;
}

export interface BawaalCustomerProfile {
  id: string;
  phone: string;
  full_name: string;
  email: string | null;
}

export interface BawaalAddressRecord {
  id: string;
  label: string;
  recipient_name: string;
  recipient_phone: string;
  address_line: string;
  area: string;
  city: string;
  pincode: string;
  is_default: boolean;
}

export interface BawaalOrderRecord {
  id: string;
  order_number: string;
  status: string;
  payment_method: string;
  payment_status: string;
  subtotal_paise: number;
  delivery_charge_paise: number;
  tax_paise: number;
  discount_paise: number;
  total_paise: number;
  placed_at: string;
  address_snapshot?: {
    recipientName?: string;
    recipientPhone?: string;
    addressLine?: string;
    area?: string;
    city?: string;
  };
  order_items?: Array<{
    id: string;
    product_id?: string | null;
    product_name_snapshot: string;
    portion_snapshot: string;
    unit_price_paise: number;
    quantity: number;
    line_total_paise: number;
  }>;
  order_status_history?: Array<{
    to_status: string;
    note?: string;
    created_at?: string;
  }>;
}

export class BawaalApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function apiRequest<T>(
  path: string,
  options: { method?: string; body?: unknown; token?: string | null } = {}
): Promise<T> {
  const res = await fetch(`${BACKEND_URL}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const payload = (await res.json().catch(() => null)) as {
    success?: boolean;
    data?: T;
    error?: { code?: string; message?: string } | string;
  } | null;

  if (!res.ok || (payload && payload.success === false)) {
    const err = payload?.error;
    const msg =
      typeof err === 'string' ? err : err?.message || `Request failed (${res.status})`;
    const code = typeof err === 'object' && err?.code ? err.code : `HTTP_${res.status}`;
    throw new BawaalApiError(res.status, code, msg);
  }

  return (payload && 'data' in payload ? payload.data : payload) as T;
}

export const bawaalApi = {
  fetchBrandConfig: () =>
    apiRequest<{
      brand: { id: string; slug: string; name: string };
      outlets: Array<{ id: string; code: string; name: string; address_line?: string }>;
      payment: { publicKeyId: string | null; codEnabled: boolean; upiEnabled: boolean; cardEnabled: boolean };
    }>(`/api/v1/brands/${BAWAAL_BRAND_SLUG}/config`),

  fetchMenu: (outletId?: string | null) =>
    apiRequest<{
      categories: Array<{ id: string; slug: string; name: string }>;
      products: BawaalBackendProduct[];
    }>(
      `/api/v1/brands/${BAWAAL_BRAND_SLUG}/menu${
        outletId ? `?outletId=${encodeURIComponent(outletId)}` : ''
      }`
    ),

  fetchApplicableOffers: (outletId?: string | null) => {
    const qs = new URLSearchParams({ brandSlug: BAWAAL_BRAND_SLUG });
    if (outletId) qs.set('outletId', outletId);
    return apiRequest<BawaalApplicableOffer[]>(
      `/api/v1/offers/applicable?${qs.toString()}`
    );
  },

  sendCustomerOtp: (phone: string) =>
    apiRequest<{ sent: boolean; phone: string }>('/api/v1/auth/customer/otp', {
      method: 'POST',
      body: { phone },
    }),

  verifyCustomerOtp: (phone: string, token: string) =>
    apiRequest<{
      accessToken: string;
      expiresIn: number;
      customer: BawaalCustomerProfile;
      loyalty: { completedInCycle: number; isNinthOrderFree: boolean };
    }>('/api/v1/auth/customer/verify', {
      method: 'POST',
      body: { phone, token },
    }),

  registerCustomer: (payload: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) =>
    apiRequest<{
      accessToken: string;
      expiresIn: number;
      customer: BawaalCustomerProfile;
      loyalty: { completedInCycle: number; isNinthOrderFree: boolean };
    }>('/api/v1/auth/customer/register', {
      method: 'POST',
      body: payload,
    }),

  loginCustomer: (payload: { email: string; password: string }) =>
    apiRequest<{
      accessToken: string;
      expiresIn: number;
      customer: BawaalCustomerProfile;
      loyalty: { completedInCycle: number; isNinthOrderFree: boolean };
    }>('/api/v1/auth/customer/login', {
      method: 'POST',
      body: payload,
    }),

  getProfile: (token: string) =>
    apiRequest<{
      customer: BawaalCustomerProfile;
      loyalty: { completedInCycle: number; isNinthOrderFree: boolean };
    }>('/api/v1/customers/me', { token }),

  updateProfile: (token: string, patch: { fullName?: string; email?: string }) =>
    apiRequest<BawaalCustomerProfile>('/api/v1/customers/me', {
      method: 'PATCH',
      body: patch,
      token,
    }),

  listAddresses: (token: string) =>
    apiRequest<BawaalAddressRecord[]>('/api/v1/customers/me/addresses', { token }),

  createAddress: (
    token: string,
    payload: {
      label: string;
      recipient_name: string;
      recipient_phone: string;
      address_line: string;
      area: string;
      city: string;
      pincode: string;
      is_default?: boolean;
    }
  ) =>
    apiRequest<BawaalAddressRecord>('/api/v1/customers/me/addresses', {
      method: 'POST',
      body: payload,
      token,
    }),

  deleteAddress: (token: string, addressId: string) =>
    apiRequest<{ deleted: boolean }>(`/api/v1/customers/me/addresses/${encodeURIComponent(addressId)}`, {
      method: 'DELETE',
      token,
    }),

  quoteCart: (params: {
    outletId: string;
    items: Array<{ productId?: string; itemName: string; quantity: number; plateSize: string }>;
    couponCode?: string | null;
    token?: string | null;
  }) =>
    apiRequest<BawaalQuoteResponse>('/api/v1/cart/quote', {
      method: 'POST',
      token: params.token,
      body: {
        brandSlug: BAWAAL_BRAND_SLUG,
        outletId: params.outletId,
        fulfillmentType: 'delivery',
        couponCode: params.couponCode || null,
        items: params.items,
      },
    }),

  createOrder: (
    token: string,
    payload: {
      outletId: string;
      idempotencyKey: string;
      paymentMethod: 'razorpay' | 'cod';
      customerName: string;
      customerPhone: string;
      customerEmail?: string;
      couponCode?: string | null;
      deliveryAddress?: Record<string, unknown>;
      deliveryInstruction?: string;
      items: Array<{ productId?: string; itemName: string; quantity: number; plateSize: string }>;
    }
  ) =>
    apiRequest<{
      duplicate: boolean;
      order: BawaalOrderRecord;
      orderToken: string;
      razorpay?: { orderId: string; amountPaise: number; currency: string; keyId: string } | null;
    }>('/api/v1/orders', {
      method: 'POST',
      token,
      body: { brandSlug: BAWAAL_BRAND_SLUG, ...payload },
    }),

  verifyRazorpayPayment: (
    token: string,
    payload: {
      orderId: string;
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    }
  ) =>
    apiRequest<{ alreadyVerified: boolean; order: BawaalOrderRecord }>(
      '/api/v1/payments/razorpay/verify',
      { method: 'POST', token, body: payload }
    ),

  listOrders: (token: string) =>
    apiRequest<BawaalOrderRecord[]>('/api/v1/orders', { token }),

  getOrder: (token: string, orderNumber: string) =>
    apiRequest<BawaalOrderRecord>(`/api/v1/orders/${encodeURIComponent(orderNumber)}`, {
      token,
    }),
};
