import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const mockUser = { name: 'Admin', role: 'owner', email: email || 'admin@yourcabco.com' };
      localStorage.setItem('adminUser', JSON.stringify(mockUser));
      toast.success('Welcome back!');
      navigate('/admin');
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-olive/5 via-cream to-sand/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-pattern-leaves opacity-50" />
      <div className="absolute top-20 left-20 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-olive/5 rounded-full blur-3xl" />

      <form onSubmit={handleSubmit} className="relative bg-white/95 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 w-full max-w-sm mx-4">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gold to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-gold/20 mb-4">
            <span className="text-white font-heading font-bold text-2xl">YC</span>
          </div>
          <h1 className="font-heading text-2xl font-bold text-olive">Your Cab Company</h1>
          <p className="text-gray-400 text-sm mt-1">Sign in to admin panel</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourcabco.com"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none bg-gray-50/50 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-gold/30 focus:border-gold outline-none bg-gray-50/50 text-sm"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-olive to-olive-dark text-white py-3 rounded-xl font-semibold hover:from-olive-dark hover:to-olive transition-all shadow-lg shadow-olive/20 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </div>

        <details className="mt-6">
          <summary className="text-xs text-gray-300 hover:text-gray-400 cursor-pointer text-center">Demo accounts</summary>
          <div className="mt-2 text-[10px] text-gray-400 text-left space-y-0.5 bg-gray-50 rounded-lg p-2">
            <p>Any email / any password works (demo mode)</p>
            <p>admin@yourcabco.com / admin123</p>
            <p>manager@yourcabco.com / manager123</p>
          </div>
        </details>

        <div className="mt-3 text-center">
          <a href="/" className="text-xs text-gray-400 hover:text-gold transition-colors">
            ← Back to website
          </a>
        </div>
      </form>
    </div>
  );
}
