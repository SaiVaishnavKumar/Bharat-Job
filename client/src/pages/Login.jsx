import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DEMO_ACCOUNTS = [
  { label: 'Admin', email: 'admin@jobportal.com', password: 'admin123', name: 'Admin User', role: 'admin' },
  { label: 'Recruiter', email: 'recruiter@jobportal.com', password: 'recruiter123', name: 'Jane Smith', role: 'recruiter' },
  { label: 'Job Seeker', email: 'seeker@jobportal.com', password: 'seeker123', name: 'Sai Vaishnav Kumar', role: 'seeker' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate a short delay
    setTimeout(() => {
      const account = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password);
      if (account) {
        login({ name: account.name, email: account.email, role: account.role });
        navigate('/dashboard');
      } else {
        setError('Invalid email or password. Try a demo account below.');
      }
      setLoading(false);
    }, 600);
  };

  const fillDemo = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center px-6 py-16 bg-background">
      <div className="w-full max-w-md">
        <div className="section-label inline-block">Sign In</div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2 mt-1">Welcome back.</h1>
        <p className="text-zinc-400 mb-10">Pick up where you left off.</p>

        {error && (
          <div className="mb-6 bg-red-950/50 border border-red-800/50 text-red-400 text-sm px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-white mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Signing in…
              </span>
            ) : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-sm text-zinc-400">
          New here?{' '}
          <Link to="/signup" className="text-white hover:text-primary underline underline-offset-4 decoration-zinc-600 transition-colors">
            Create an account
          </Link>
        </p>

        {/* Demo accounts */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-4">Demo Accounts</div>
          <div className="space-y-2">
            {DEMO_ACCOUNTS.map(acc => (
              <button
                key={acc.email}
                onClick={() => fillDemo(acc)}
                className="w-full flex items-center justify-between text-left border border-border rounded-lg px-4 py-3 hover:border-zinc-600 hover:bg-surface transition-all group"
              >
                <div>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide mr-3">{acc.label}</span>
                  <span className="text-xs font-mono text-zinc-400">{acc.email}</span>
                </div>
                <span className="text-xs font-mono text-zinc-600 group-hover:text-zinc-400 transition-colors">{acc.password}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
