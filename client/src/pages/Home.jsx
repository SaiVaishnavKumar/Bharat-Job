import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, FileSearch, GraduationCap, LineChart, MapPin, Briefcase, ArrowUpRight } from 'lucide-react';
import { jobs } from '../data/mockData';

const features = [
  {
    icon: <BrainCircuit size={28} />,
    title: 'AI Career Mentor',
    desc: 'A personal mentor in your pocket. Career advice, salary negotiation, transition plans — informed by your resume and target role.',
    path: '/ai-mentor',
  },
  {
    icon: <FileSearch size={28} />,
    title: 'ATS Resume Checker',
    desc: 'Paste a job, get a score, see exactly what keywords and signals you\'re missing.',
    path: '/ats-checker',
  },
  {
    icon: <GraduationCap size={28} />,
    title: 'Interview Simulator',
    desc: 'Live mock interviews. Behavioural + technical. Realistic, with feedback after every answer.',
    path: '/ai-interview',
  },
  {
    icon: <LineChart size={28} />,
    title: 'Recruiter Analytics',
    desc: 'Pipelines, applicant signal, time-to-hire dashboards. Built for recruiters who measure outcomes.',
    path: '/dashboard',
  },
];

const logos = ['Stripe', 'Linear', 'Notion', 'Cloudflare', 'Vercel', 'Razorpay', 'Anthropic', 'HashiCorp', 'OpenMind', 'Naukri'];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-16 md:py-28 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
            EST. 2026 · AI-NATIVE HIRING
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.05] mb-7">
            Work that <br />
            <em className="text-primary not-italic">actually</em> <br />
            matches <br />
            your craft.
          </h1>

          <p className="text-lg text-zinc-400 mb-10 max-w-md leading-relaxed">
            Hire/AI pairs job seekers with roles using semantic matching, an AI career mentor, ATS scoring and live interview simulators — and gives recruiters real signal instead of resume soup.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-14">
            <Link to="/jobs" className="btn-accent text-sm">
              Browse 12,000+ jobs <ArrowRight size={16} />
            </Link>
            <Link to="/signup?role=recruiter" className="btn-outline text-sm">
              Post a job · for recruiters
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[['12k+', 'Open roles'], ['340k', 'Candidates'], ['94%', 'Match relevance']].map(([val, lbl]) => (
              <div key={lbl}>
                <div className="text-3xl font-bold text-white mb-1">{val}</div>
                <div className="text-xs text-zinc-500 uppercase tracking-wide">{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero image */}
        <div className="relative">
          <div className="aspect-[4/5] rounded-xl overflow-hidden border border-border relative shadow-2xl shadow-black/50">
            <img
              src="/hero_office.png"
              alt="Modern office environment"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-black/70 backdrop-blur-md border border-white/10 p-4 rounded-xl">
                <div className="text-[10px] font-semibold tracking-widest uppercase text-zinc-400 mb-1">FEATURED</div>
                <div className="font-serif font-bold text-white text-base leading-tight mb-2">
                  Senior Frontend Engineer at Vercel Labs · Bengaluru
                </div>
                <div className="flex gap-4 text-[11px] text-zinc-400">
                  <span>₹25L – ₹45L</span>
                  <span>Hybrid</span>
                  <span>4–7y exp</span>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative glow */}
          <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full -z-10"></div>
        </div>
      </section>

      {/* ── Logo Marquee ─────────────────────────────── */}
      <div className="border-y border-border py-5 overflow-hidden bg-surface/50">
        <div className="animate-marquee gap-16 items-center opacity-40">
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className="text-white font-serif text-lg italic mx-8 whitespace-nowrap">{l}</span>
          ))}
        </div>
      </div>

      {/* ── Features ─────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full">
        <div className="mb-14">
          <div className="section-label">02 / What you get</div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white max-w-2xl leading-tight">
            A complete hiring operating system — not another job board.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map(f => (
            <Link key={f.title} to={f.path} className="card group hover:border-primary/40 hover:bg-surface/80">
              <div className="text-primary mb-5">{f.icon}</div>
              <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Jobs ─────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="section-label">03 / Latest</div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">Hand-picked roles, today.</h2>
          </div>
          <Link to="/jobs" className="text-sm font-medium text-white border-b border-white hover:border-primary hover:text-primary pb-0.5 transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map(job => (
            <Link key={job.id} to={`/jobs/${job.id}`} className="card group hover:border-primary/40 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-semibold tracking-widest uppercase text-zinc-500">
                  {String(job.id).padStart(2,'0')} / {job.type}
                </span>
                <ArrowUpRight size={16} className="text-zinc-600 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">{job.title}</h3>
              <div className="flex items-center gap-2 mb-5 text-sm">
                <span className="text-zinc-400">{job.company}</span>
                {job.verified && (
                  <span className="flex items-center gap-1 text-primary text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>verified
                  </span>
                )}
              </div>
              <div className="mt-auto space-y-3">
                <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
                  <span className="flex items-center gap-1"><MapPin size={12} />{job.location}</span>
                  <span className="flex items-center gap-1"><Briefcase size={12} />{job.workType}</span>
                  {job.salary && <span className="font-mono">{job.salary}</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map(t => (
                    <span key={t} className="bg-background border border-border px-2.5 py-0.5 rounded text-xs text-zinc-400">{t}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto bg-white rounded-2xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 max-w-2xl">
            <div className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-6">04 / Ready?</div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-black leading-tight mb-10">
              Stop optimizing resumes for robots. Build a real career instead.
            </h2>
            <Link to="/signup" className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-lg font-medium inline-flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
              Create your free account <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
