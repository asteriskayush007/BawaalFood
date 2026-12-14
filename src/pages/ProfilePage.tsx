import React, { useEffect, useState, type FormEvent } from 'react';
import { LogOut, MapPin, Phone, Plus, Trash2, User } from 'lucide-react';
import { useBawaalStore } from '../context/StoreContext';
import { bawaalApi, type BawaalAddressRecord } from '../lib/bawaalApi';
import { HexButton, ScallopDivider } from '../components/DesiPrimitives';

export const ProfilePage: React.FC = () => {
  const { token, customer, loyalty, setAuthSession, logout } = useBawaalStore();

  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [fullName, setFullName] = useState(customer?.full_name || '');
  const [email, setEmail] = useState(customer?.email || '');
  const [addresses, setAddresses] = useState<BawaalAddressRecord[]>([]);
  const [newAddressLine, setNewAddressLine] = useState('');
  const [newArea, setNewArea] = useState('LDA Colony');
  const [newPincode, setNewPincode] = useState('226012');
  const [profileMsg, setProfileMsg] = useState('');

  useEffect(() => {
    setFullName(customer?.full_name || '');
    setEmail(customer?.email || '');
  }, [customer]);

  useEffect(() => {
    if (!token) return;
    bawaalApi
      .listAddresses(token)
      .then((rows) => setAddresses(rows || []))
      .catch(() => {});
  }, [token]);

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const normalized = phone.startsWith('+') ? phone.trim() : `+91${phone.trim()}`;
      await bawaalApi.sendCustomerOtp(normalized);
      setPhone(normalized);
      setOtpSent(true);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to send OTP.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await bawaalApi.verifyCustomerOtp(phone, otpCode.trim());
      setAuthSession(res.accessToken, res.customer, res.loyalty);
      setOtpCode('');
      setOtpSent(false);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Invalid or expired OTP.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    const updated = await bawaalApi.updateProfile(token, { fullName, email });
    setAuthSession(token, updated, loyalty);
    setProfileMsg('Profile saved to PostgreSQL!');
  };

  const handleAddAddress = async (e: FormEvent) => {
    e.preventDefault();
    if (!token || !newAddressLine.trim()) return;
    const created = await bawaalApi.createAddress(token, {
      label: 'Home',
      recipient_name: fullName || customer?.full_name || 'Customer',
      recipient_phone: customer?.phone || phone,
      address_line: newAddressLine.trim(),
      area: newArea.trim(),
      city: 'Lucknow',
      pincode: newPincode.trim(),
      is_default: addresses.length === 0,
    });
    setAddresses((prev) => [created, ...prev]);
    setNewAddressLine('');
  };

  const handleDeleteAddress = async (id: string) => {
    if (!token) return;
    await bawaalApi.deleteAddress(token, id);
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="bg-[#FFF4DF] text-[#191512] min-h-[70vh]">
      <section className="bg-[#164B35] text-[#FFF4DF] py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
            Supabase Phone OTP • Central Account
          </div>
          <h1 className="font-poster uppercase text-4xl sm:text-6xl leading-none">
            Customer <span className="text-[#FFC928]">Profile</span>
          </h1>
        </div>
      </section>

      <ScallopDivider topColor="#164B35" bottomColor="#FFF4DF" />

      <section className="max-w-3xl mx-auto px-4 sm:px-8 py-12 space-y-6">
        {!token ? (
          <div className="p-6 sm:p-8 bg-[#FFF9EE] border-2 border-[#191512] shadow-[6px_6px_0_#191512] space-y-4">
            <h2 className="font-display font-extrabold text-2xl uppercase flex items-center gap-2">
              <Phone className="w-5 h-5 text-[#D92720]" /> Sign In With Phone OTP
            </h2>
            <p className="text-sm text-[#191512]/75">
              Real SMS OTP verification powered by Supabase Auth. Zero demo OTPs.
            </p>
            {authError && (
              <div className="p-3 bg-[#D92720]/10 border border-[#D92720] text-[#D92720] text-xs font-semibold">
                {authError}
              </div>
            )}
            {!otpSent ? (
              <form onSubmit={(e) => void handleSendOtp(e)} className="space-y-3">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile number (+9198...)"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF4DF] border-2 border-[#191512] text-sm"
                />
                <HexButton type="submit" variant="red" size="md" className="w-full">
                  {authLoading ? 'Sending OTP...' : 'Send SMS OTP'}
                </HexButton>
              </form>
            ) : (
              <form onSubmit={(e) => void handleVerifyOtp(e)} className="space-y-3">
                <p className="text-xs font-semibold">Enter SMS OTP sent to {phone}:</p>
                <input
                  type="text"
                  required
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="6-digit OTP"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF4DF] border-2 border-[#191512] text-sm font-mono tracking-widest"
                />
                <div className="flex gap-3">
                  <HexButton type="submit" variant="green" size="md" className="flex-1">
                    {authLoading ? 'Verifying...' : 'Verify & Sign In'}
                  </HexButton>
                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="px-4 py-2 text-xs font-bold underline cursor-pointer"
                  >
                    Change Number
                  </button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <>
            <div className="p-6 bg-[#FFF9EE] border-2 border-[#191512] shadow-[5px_5px_0_#191512] space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-extrabold text-xl uppercase flex items-center gap-2">
                  <User className="w-5 h-5 text-[#D92720]" /> {customer?.phone}
                </h2>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D92720] underline cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>

              {loyalty && (
                <div className="p-3 rounded-xl bg-[#FFC928]/40 border border-[#191512] text-xs font-semibold">
                  8+1 Loyalty Streak: {loyalty.completedInCycle}/8 paid orders{' '}
                  {loyalty.isNinthOrderFree ? '— Your next order qualifies for FREE reward!' : ''}
                </div>
              )}

              <form onSubmit={(e) => void handleSaveProfile(e)} className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFF4DF] border-2 border-[#191512] text-sm"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email for digital receipts"
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFF4DF] border-2 border-[#191512] text-sm"
                />
                <div className="sm:col-span-2 flex items-center gap-3">
                  <HexButton type="submit" variant="yellow" size="sm">
                    Save Profile
                  </HexButton>
                  {profileMsg && <span className="text-xs font-bold text-[#164B35]">{profileMsg}</span>}
                </div>
              </form>
            </div>

            <div className="p-6 bg-[#FFF9EE] border-2 border-[#191512] shadow-[5px_5px_0_#191512] space-y-4">
              <h3 className="font-display font-extrabold text-lg uppercase flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#D92720]" /> Saved Addresses
              </h3>
              <form onSubmit={(e) => void handleAddAddress(e)} className="grid gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  value={newAddressLine}
                  onChange={(e) => setNewAddressLine(e.target.value)}
                  placeholder="House/Flat & Street"
                  className="px-3 py-2 rounded-xl bg-[#FFF4DF] border-2 border-[#191512] text-xs"
                />
                <input
                  type="text"
                  value={newArea}
                  onChange={(e) => setNewArea(e.target.value)}
                  placeholder="Area"
                  className="px-3 py-2 rounded-xl bg-[#FFF4DF] border-2 border-[#191512] text-xs"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newPincode}
                    onChange={(e) => setNewPincode(e.target.value)}
                    placeholder="Pincode"
                    className="w-24 px-3 py-2 rounded-xl bg-[#FFF4DF] border-2 border-[#191512] text-xs"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-xl bg-[#164B35] text-[#FFC928] font-display font-extrabold text-xs uppercase cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </form>
              <div className="space-y-2">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-3 rounded-xl bg-[#FFF4DF] border border-[#191512] flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-bold">{addr.label} • {addr.area} ({addr.pincode})</p>
                      <p className="text-[#191512]/75">{addr.address_line}, {addr.city}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteAddress(addr.id)}
                      className="text-[#D92720] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
};
