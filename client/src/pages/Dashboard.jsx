import { Link } from 'react-router-dom';
import { FileText, CheckCircle, BrainCircuit, GraduationCap, BarChart, ArrowRight, BookmarkPlus, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  const tools = [
    { name: 'Resume Builder', desc: 'Edit your living resume.', icon: <FileText size={22} />, path: '/resume-builder' },
    { name: 'ATS Checker', desc: 'Score your CV vs any JD.', icon: <CheckCircle size={22} />, path: '/ats-checker' },
    { name: 'AI Mentor', desc: 'Career advice on tap.', icon: <BrainCircuit size={22} />, path: '/ai-mentor' },
    { name: 'Interview Sim', desc: 'Practice with realistic Qs.', icon: <GraduationCap size={22} />, path: '/ai-interview' },
    { name: 'Skill Gap', desc: 'What to learn next.', icon: <BarChart size={22} />, path: '#' },
  ];

  const applications = [
    { title: 'AI Research Internship', company: 'Anthropic', date: '12/05/2026', status: 'Applied' },
  ];

  return (
    <div className="px-6 md:px-12 py-16 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="mb-12 pb-10 border-b border-border">
        <div className="section-label">Dashboard</div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
          Hello, {user?.name || 'there'}.
        </h1>
        <p className="text-zinc-400 text-lg">Your career, in motion.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: 'Applications', val: '1', sub: 'this month' },
          { label: 'Profile Views', val: '24', sub: 'last 7 days' },
          { label: 'Saved Jobs', val: '0', sub: 'bookmarked' },
          { label: 'ATS Score', val: '72%', sub: 'last scan' },
        ].map(s => (
          <div key={s.label} className="card">
            <div className="text-3xl font-bold text-white mb-1">{s.val}</div>
            <div className="text-sm font-medium text-zinc-300">{s.label}</div>
            <div className="text-xs text-zinc-600">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-5">Your Tools</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {tools.map(tool => (
            <Link to={tool.path} key={tool.name} className="card group hover:border-primary/40 flex flex-col gap-3">
              <div className="text-primary">{tool.icon}</div>
              <div>
                <h3 className="text-sm font-bold text-white mb-0.5 group-hover:text-primary transition-colors">{tool.name}</h3>
                <p className="text-xs text-zinc-500">{tool.desc}</p>
              </div>
              <ArrowRight size={14} className="text-zinc-700 group-hover:text-primary transition-colors mt-auto" />
            </Link>
          ))}
        </div>
      </div>

      {/* Applications + Saved */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
            Applications
            <span className="text-base font-normal text-zinc-500">({applications.length})</span>
          </h2>
          <div className="space-y-3">
            {applications.map((app, i) => (
              <div key={i} className="card flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-white text-sm">{app.title}</h3>
                  <p className="text-xs text-zinc-500 mt-0.5">{app.company} · {app.date}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded border ${
                  app.status === 'Applied' ? 'border-zinc-700 text-zinc-300 bg-zinc-900' :
                  app.status === 'Interview' ? 'border-green-700 text-green-300 bg-green-950' :
                  'border-yellow-700 text-yellow-300 bg-yellow-950'
                }`}>{app.status}</span>
              </div>
            ))}
            {applications.length === 0 && (
              <div className="text-zinc-500 text-sm py-4">No applications yet.</div>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
            Saved Jobs
            <span className="text-base font-normal text-zinc-500">(0)</span>
          </h2>
          <div className="card flex flex-col items-center justify-center py-12 text-center border-dashed">
            <BookmarkPlus size={32} className="text-zinc-700 mb-3" />
            <p className="text-zinc-400 text-sm mb-1">No saved jobs yet.</p>
            <p className="text-zinc-600 text-xs mb-4">Browse jobs and save your favourites.</p>
            <Link to="/jobs" className="btn-outline text-xs py-2 px-4">Browse Jobs</Link>
          </div>
        </div>
      </div>

      {/* Recommended Jobs */}
      <div className="mt-12">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-white">Recommended for You</h2>
          <Link to="/jobs" className="text-sm text-zinc-400 hover:text-white transition-colors">View all →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'AI Research Internship', company: 'Anthropic', type: 'INTERNSHIP', match: '98% match' },
            { title: 'Junior Full-Stack Developer', company: 'LinkedIn Learning', type: 'FULL-TIME', match: '94% match' },
            { title: 'iOS Engineer', company: 'Notion', type: 'FULL-TIME', match: '87% match' },
          ].map((job, i) => (
            <div key={i} className="card hover:border-primary/40">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-semibold tracking-widest uppercase text-zinc-500">{job.type}</span>
                <span className="text-[10px] font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">{job.match}</span>
              </div>
              <h3 className="font-bold text-white text-sm mb-1">{job.title}</h3>
              <p className="text-xs text-zinc-500 mb-4">{job.company}</p>
              <Link to="/jobs" className="text-xs text-primary hover:text-primary-hover flex items-center gap-1 transition-colors">
                View Job <ArrowRight size={12} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
