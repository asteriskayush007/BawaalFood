import React, { useState, type FormEvent } from 'react';
import { ArrowRight, Lock, Mail, Phone } from 'lucide-react';
import { HexButton, ScallopDivider } from '../components/DesiPrimitives';
import { useBawaalStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { bawaalApi } from '../lib/bawaalApi';

export const LoginPage: React.FC = () => {
  const { setAuthSession } = useBawaalStore();
  const { navigate, redirectAfterAuth, setRedirectAfterAuth } = useRouter();

  const [mode, setMode] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const completeRedirect = () => {
    const dest = redirectAfterAuth || '/profile';
    setRedirectAfterAuth(null);
    navigate(dest);
  };

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await bawaalApi.loginCustomer({
        email: email.trim(),
        password,
      });
      setAuthSession(res.accessToken, res.customer, res.loyalty);
      completeRedirect();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const normalized = phone.startsWith('+')
        ? phone.trim()
        : `+91${phone.replace(/\D/g, '')}`;
      await bawaalApi.sendCustomerOtp(normalized);
      setPhone(normalized);
      setOtpSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await bawaalApi.verifyCustomerOtp(phone, otpCode.trim());
      setAuthSession(res.accessToken, res.customer, res.loyalty);
      completeRedirect();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FFF4DF] text-[#191512] min-h-[75vh]">
      <section className="bg-[#D92720] text-[#FFF4DF] py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
            Bawaal Account • Protected Access
          </div>
          <h1 className="font-poster uppercase text-4xl sm:text-6xl leading-none">
            Sign <span className="text-[#FFC928]">In</span>
          </h1>
        </div>
      </section>

      <ScallopDivider topColor="#D92720" bottomColor="#FFF4DF" />

      <section className="max-w-md mx-auto px-4 sm:px-6 py-10">
        <div className="p-6 sm:p-8 bg-[#FFF9EE] border-2 border-[#191512] shadow-[6px_6px_0_#191512] space-y-5">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('email');
                setError('');
              }}
              className={`py-2 text-xs font-display font-extrabold uppercase border-2 border-[#191512] cursor-pointer ${
                mode === 'email' ? 'bg-[#FFC928]' : 'bg-[#FFF4DF]'
              }`}
            >
              Email & Password
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('otp');
                setError('');
              }}
              className={`py-2 text-xs font-display font-extrabold uppercase border-2 border-[#191512] cursor-pointer ${
                mode === 'otp' ? 'bg-[#FFC928]' : 'bg-[#FFF4DF]'
              }`}
            >
              Phone OTP
            </button>
          </div>

          {error && (
            <div className="p-3 bg-[#D92720]/10 border border-[#D92720] text-xs font-semibold text-[#D92720]">
              {error}
            </div>
          )}

          {mode === 'email' ? (
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase mb-1">Email</label>
                <div className="flex items-center border-2 border-[#191512] bg-[#FFF4DF] px-3">
                  <Mail className="w-4 h-4 mr-2 text-[#191512]/70" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full py-2.5 bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase mb-1">Password</label>
                <div className="flex items-center border-2 border-[#191512] bg-[#FFF4DF] px-3">
                  <Lock className="w-4 h-4 mr-2 text-[#191512]/70" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your password"
                    className="w-full py-2.5 bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <HexButton type="submit" variant="red" size="md" className="w-full" disabled={loading}>
                {loading ? 'Signing In...' : 'Sign In'} <ArrowRight className="w-4 h-4 inline ml-1" />
              </HexButton>
            </form>
          ) : !otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase mb-1">Mobile Number</label>
                <div className="flex items-center border-2 border-[#191512] bg-[#FFF4DF] px-3">
                  <Phone className="w-4 h-4 mr-2 text-[#191512]/70" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full py-2.5 bg-transparent text-sm outline-none"
                  />
                </div>
              </div>
              <HexButton type="submit" variant="red" size="md" className="w-full" disabled={loading}>
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </HexButton>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <input
                type="text"
                required
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="Enter 6-digit OTP"
                className="w-full py-2.5 px-3 border-2 border-[#191512] bg-[#FFF4DF] text-center font-bold tracking-widest outline-none"
              />
              <HexButton type="submit" variant="red" size="md" className="w-full" disabled={loading}>
                {loading ? 'Verifying...' : 'Verify & Sign In'}
              </HexButton>
            </form>
          )}

          <p className="text-center text-xs font-semibold">
            New here?{' '}
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="text-[#D92720] underline font-extrabold cursor-pointer"
            >
              Create Account
            </button>
          </p>
        </div>
      </section>
    </div>
  );
};
