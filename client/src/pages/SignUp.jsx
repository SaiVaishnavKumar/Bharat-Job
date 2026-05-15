import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Eye, EyeOff, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const [params] = useSearchParams();
  const [role, setRole] = useState(params.get('role') === 'recruiter' ? 'recruiter' : 'seeker');
  const [form, setForm] = useState({ name: '', email: '', password: '', company: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (params.get('role') === 'recruiter') setRole('recruiter');
  }, [params]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name.trim()) return 'Full name is required.';
    if (!form.email.includes('@')) return 'Enter a valid email.';
    if (form.password.length < 6) return 'Password must be at least 6 characters.';
    if (role === 'recruiter' && !form.company.trim()) return 'Company name is required for recruiters.';
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    setTimeout(() => {
      register({ name: form.name, email: form.email, role, company: form.company });
      navigate('/dashboard');
      setLoading(false);
    }, 700);
  };

  const perks = role === 'seeker'
    ? ['AI-matched job recommendations', 'ATS resume scorer', 'Interview simulator', 'AI career mentor']
    : ['Post unlimited jobs', 'Recruiter analytics dashboard', 'Applicant pipeline view', 'Priority candidate matching'];

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-stretch">
      {/* Left panel — perks */}
      <div className="hidden lg:flex flex-col justify-center w-2/5 bg-surface border-r border-border px-12 py-16">
        <div className="w-3 h-3 bg-primary rotate-45 mb-8"></div>
        <h2 className="text-3xl font-serif font-bold text-white mb-3">
          {role === 'seeker' ? 'Land your dream role.' : 'Hire smarter, faster.'}
        </h2>
        <p className="text-zinc-400 text-sm mb-10 leading-relaxed">
          {role === 'seeker'
            ? 'Everything you need to go from job seeker to hired — powered by AI.'
            : 'Recruit with AI-powered signal, not resume noise.'}
        </p>
        <ul className="space-y-4">
          {perks.map(perk => (
            <li key={perk} className="flex items-center gap-3 text-sm text-zinc-300">
              <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0">
                <Check size={11} className="text-primary" />
              </div>
              {perk}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-12">
          <img src="/hero_office.png" alt="" className="rounded-xl opacity-50 grayscale object-cover h-48 w-full" />
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 bg-background">
        <div className="w-full max-w-md">
          <div className="section-label inline-block">Join</div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 mt-1">Create your account.</h1>

          {/* Role Toggle */}
          <div className="flex w-full mb-8 border border-border rounded-lg overflow-hidden">
            {[
              { id: 'seeker', label: 'Job Seeker' },
              { id: 'recruiter', label: 'Recruiter' },
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setRole(opt.id)}
                className={`flex-1 py-4 px-5 text-left transition-all ${
                  role === opt.id
                    ? 'bg-white text-black'
                    : 'bg-background text-zinc-400 hover:text-white'
                }`}
              >
                <div className="text-[10px] font-semibold tracking-widest uppercase mb-1 opacity-60">I'M A</div>
                <div className="font-bold text-sm">{opt.label}</div>
              </button>
            ))}
          </div>

          {error && (
            <div className="mb-6 bg-red-950/50 border border-red-800/50 text-red-400 text-sm px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-white mb-2">Full Name</label>
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Sai Vaishnav Kumar"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email <span className="text-primary">*</span>
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Password (min 6)</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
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
              {/* Password strength */}
              {form.password && (
                <div className="flex gap-1 mt-2">
                  {[2, 4, 6, 10].map((minLen, i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full ${form.password.length >= minLen ? 'bg-primary' : 'bg-border'}`}></div>
                  ))}
                </div>
              )}
            </div>

            {role === 'recruiter' && (
              <div>
                <label className="block text-sm font-medium text-white mb-2">Company</label>
                <input
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Acme Corp"
                  className="input-field"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Creating account…
                </span>
              ) : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-sm text-zinc-400">
            Already a member?{' '}
            <Link to="/login" className="text-white hover:text-primary underline underline-offset-4 decoration-zinc-600 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
