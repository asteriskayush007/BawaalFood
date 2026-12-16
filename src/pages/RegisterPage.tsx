import React, { useState, type FormEvent } from 'react';
import { ArrowRight, Lock, Mail, Phone, User } from 'lucide-react';
import { HexButton, ScallopDivider } from '../components/DesiPrimitives';
import { useBawaalStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { bawaalApi } from '../lib/bawaalApi';

export const RegisterPage: React.FC = () => {
  const { setAuthSession } = useBawaalStore();
  const { navigate, redirectAfterAuth, setRedirectAfterAuth } = useRouter();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await bawaalApi.registerCustomer({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });
      setAuthSession(res.accessToken, res.customer, res.loyalty);
      const dest = redirectAfterAuth || '/profile';
      setRedirectAfterAuth(null);
      navigate(dest);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FFF4DF] text-[#191512] min-h-[75vh]">
      <section className="bg-[#164B35] text-[#FFF4DF] py-10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#FFC928] mb-2">
            Bawaal Account • 8+1 Loyalty Club
          </div>
          <h1 className="font-poster uppercase text-4xl sm:text-6xl leading-none">
            Create <span className="text-[#FFC928]">Account</span>
          </h1>
        </div>
      </section>

      <ScallopDivider topColor="#164B35" bottomColor="#FFF4DF" />

      <section className="max-w-md mx-auto px-4 sm:px-6 py-10">
        <form
          onSubmit={handleRegister}
          className="p-6 sm:p-8 bg-[#FFF9EE] border-2 border-[#191512] shadow-[6px_6px_0_#191512] space-y-4"
        >
          {error && (
            <div className="p-3 bg-[#D92720]/10 border border-[#D92720] text-xs font-semibold text-[#D92720]">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase mb-1">Full Name</label>
            <div className="flex items-center border-2 border-[#191512] bg-[#FFF4DF] px-3">
              <User className="w-4 h-4 mr-2 text-[#191512]/70" />
              <input
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full py-2.5 bg-transparent text-sm outline-none"
              />
            </div>
          </div>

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

          <div>
            <label className="block text-xs font-bold uppercase mb-1">Password</label>
            <div className="flex items-center border-2 border-[#191512] bg-[#FFF4DF] px-3">
              <Lock className="w-4 h-4 mr-2 text-[#191512]/70" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full py-2.5 bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          <HexButton type="submit" variant="red" size="md" className="w-full" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}{' '}
            <ArrowRight className="w-4 h-4 inline ml-1" />
          </HexButton>

          <p className="text-center text-xs font-semibold">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-[#D92720] underline font-extrabold cursor-pointer"
            >
              Sign In
            </button>
          </p>
        </form>
      </section>
    </div>
  );
};
