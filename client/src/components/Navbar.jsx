import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sun, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const navLinks = user
    ? [
        { to: '/jobs', label: 'Jobs' },
        { to: '/resume-builder', label: 'Resume' },
        { to: '/ai-mentor', label: 'Mentor' },
        { to: '/ai-interview', label: 'Interview' },
        { to: '/pricing', label: 'Pricing' },
        { to: '/dashboard', label: 'Dashboard' },
      ]
    : [
        { to: '/jobs', label: 'Jobs' },
        { to: '/pricing', label: 'Pricing' },
      ];

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="px-6 md:px-12 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-3 h-3 bg-primary rotate-45 group-hover:rotate-[225deg] transition-transform duration-500"></div>
          <span className="font-bold text-xl tracking-tighter text-white">HIRE/AI</span>
          <span className="text-[10px] text-zinc-500 tracking-widest uppercase ml-1 hidden sm:block">Job Portal</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors ${
                isActive(link.to) ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <button className="text-zinc-500 hover:text-white transition-colors hidden sm:block">
            <Sun size={18} />
          </button>
          <a
            href="https://github.com/SaiVaishnavKumar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white transition-colors hidden sm:block"
            aria-label="GitHub Profile"
          >
            <span className="text-sm font-medium">GitHub</span>
          </a>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden md:block text-sm text-zinc-400">
                Hi, {user.name?.split(' ')[0]}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white border border-border hover:border-zinc-600 px-4 py-2 rounded-md transition-all"
              >
                <LogOut size={16} />
                <span className="hidden sm:block">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm font-medium text-white hover:text-zinc-300 transition-colors hidden sm:block">
                Login
              </Link>
              <Link
                to="/signup"
                className="text-sm font-medium bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded transition-all"
              >
                Get Started
              </Link>
            </div>
          )}
          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-zinc-400 hover:text-white ml-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface px-6 py-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-medium py-2 border-b border-border ${
                isActive(link.to) ? 'text-white' : 'text-zinc-400'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <button onClick={handleLogout} className="text-sm text-red-400 text-left py-2">
              Logout
            </button>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-outline text-sm py-2 px-4">Login</Link>
              <Link to="/signup" onClick={() => setMobileOpen(false)} className="btn-accent text-sm py-2 px-4">Get Started</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
