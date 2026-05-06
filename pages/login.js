import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../lib/auth';
import toast from 'react-hot-toast';
import { Trophy, Eye, EyeOff } from 'lucide-react';

const DEMO_ACCOUNTS = [
  { label: 'HOD – Sales',     email: 'hod.sales@vodacom.com',  role: 'HOD' },
  { label: 'HOD – Tech',      email: 'hod.tech@vodacom.com',   role: 'HOD' },
  { label: 'HRBP – Sales',    email: 'hrbp.sales@vodacom.com', role: 'HRBP' },
  { label: 'HR Admin',        email: 'hradmin@vodacom.com',    role: 'HR_ADMIN' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (email) => {
    setForm({ email, password: 'password123' });
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#0D0D0D' }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1A0000 0%, #0D0D0D 60%)' }}>
        
        {/* Background decorations */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, #E40000 0%, transparent 60%)',
        }} />
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-5"
          style={{ background: '#E40000', filter: 'blur(60px)' }} />

        <div className="relative z-10 text-center px-12">
          <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8"
            style={{ background: 'rgba(228,0,0,0.15)', border: '1px solid rgba(228,0,0,0.3)', boxShadow: '0 0 40px rgba(228,0,0,0.2)' }}>
            <Trophy size={48} style={{ color: '#E40000' }} />
          </div>
          
          <h1 className="font-display text-5xl font-black text-white mb-4 leading-tight">
            Wall of<br />
            <span className="trophy-shine">Fame</span>
          </h1>
          
          <p className="text-lg mb-3" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Celebrate excellence. Recognize talent.
          </p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Vodacom Employee of the Month
          </p>

          {/* Step indicators */}
          <div className="mt-12 space-y-4">
            {['Nomination', 'Election', 'Results'].map((step, i) => (
              <div key={step} className="flex items-center gap-4 text-left">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: 'rgba(228,0,0,0.2)', color: '#E40000', border: '1px solid rgba(228,0,0,0.3)' }}>
                  {i + 1}
                </div>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - Login form */}
      <div className="flex-1 lg:max-w-md flex flex-col justify-center p-8 lg:p-12">
        
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <Trophy size={28} style={{ color: '#E40000' }} />
          <span className="font-display font-bold text-white text-xl">Wall of Fame</span>
        </div>

        <div className="animate-fade-in">
          <h2 className="font-display text-3xl font-bold text-white mb-2">Sign In</h2>
          <p className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Access your Vodacom awards portal
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Email Address
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="you@vodacom.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input-field pr-12"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  required
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                  style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full mt-6" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Demo Accounts</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map(acc => (
                <button key={acc.email} onClick={() => quickLogin(acc.email)}
                  className="p-2.5 rounded-lg text-left transition-all hover:border-red-800"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="text-xs font-semibold text-white truncate">{acc.label}</div>
                  <div className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.35)' }}>{acc.role}</div>
                </button>
              ))}
            </div>
            <p className="text-center text-xs mt-3" style={{ color: 'rgba(255,255,255,0.25)' }}>
              All demo accounts use: password123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
