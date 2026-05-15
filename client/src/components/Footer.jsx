import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-10 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-3 h-3 bg-primary rotate-45 group-hover:rotate-[225deg] transition-transform duration-500"></div>
              <span className="font-bold text-xl tracking-tighter text-white">HIRE/AI</span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed">
              The AI-native job portal. Built for ambitious people who want roles that match their craft, not their keywords.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-zinc-500 tracking-widest uppercase mb-6">Product</h4>
            <ul className="space-y-3">
              {[['/', 'Jobs'], ['/ats-checker', 'ATS Checker'], ['/resume-builder', 'Resume Builder'], ['/ai-mentor', 'AI Mentor'], ['/ai-interview', 'Interview Sim']].map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="text-sm text-zinc-400 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-zinc-500 tracking-widest uppercase mb-6">Company</h4>
            <ul className="space-y-3">
              {[['#', 'About'], ['#', 'Careers'], ['#', 'Press'], ['#', 'Contact']].map(([path, label], i) => (
                <li key={i}>
                  <Link to={path} className="text-sm text-zinc-400 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-zinc-500 tracking-widest uppercase mb-6">Stay in the loop</h4>
            <p className="text-sm text-zinc-500 leading-relaxed">
              © 2026 Hire/AI. Crafted for humans + machines.
            </p>
            <div className="mt-6 flex gap-3">
              {[['Twitter', '#'], ['LinkedIn', '#'], ['GitHub', 'https://github.com/SaiVaishnavKumar']].map(([s, href]) => (
                <a
                  key={s}
                  href={href}
                  target={href !== '#' ? '_blank' : undefined}
                  rel={href !== '#' ? 'noopener noreferrer' : undefined}
                  className="text-xs border border-border text-zinc-500 hover:text-white hover:border-zinc-500 px-3 py-1.5 rounded transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
          <span>© 2026 HIRE/AI. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-zinc-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
