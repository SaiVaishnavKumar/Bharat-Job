import { useParams, Link } from 'react-router-dom';
import { MapPin, Briefcase, ArrowLeft, BookmarkPlus, Send } from 'lucide-react';
import { jobs } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const job = jobs.find(j => j.id === Number(id));

  if (!job) return (
    <div className="flex flex-col items-center justify-center flex-1 py-32">
      <p className="text-zinc-400 text-lg mb-4">Job not found.</p>
      <Link to="/jobs" className="btn-outline text-sm">← Back to Jobs</Link>
    </div>
  );

  return (
    <div className="px-6 md:px-12 py-16 max-w-5xl mx-auto w-full">
      <Link to="/jobs" className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors mb-8">
        <ArrowLeft size={16} /> Back to Jobs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-8">
          {/* Title */}
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase text-zinc-500 mb-2">{job.type}</div>
            <h1 className="text-4xl font-serif font-bold text-white mb-3">{job.title}</h1>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-zinc-300 font-medium">{job.company}</span>
              {job.verified && (
                <span className="flex items-center gap-1 text-primary text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>verified
                </span>
              )}
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 py-5 border-y border-border text-sm text-zinc-400">
            <span className="flex items-center gap-2"><MapPin size={15} />{job.location}</span>
            <span className="flex items-center gap-2"><Briefcase size={15} />{job.workType}</span>
            {job.salary && <span className="font-mono">{job.salary}</span>}
          </div>

          {/* Description */}
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-white">About the Role</h2>
            <p className="text-zinc-400 leading-relaxed">
              We are looking for a talented <strong className="text-white">{job.title}</strong> to join our growing team at <strong className="text-white">{job.company}</strong>. You'll work on challenging problems at scale, collaborate with a world-class team, and ship products that impact millions of users.
            </p>

            <h3 className="text-lg font-bold text-white mt-6">Responsibilities</h3>
            <ul className="space-y-2 text-zinc-400 text-sm">
              {['Design, build, and maintain high-quality software', 'Collaborate with cross-functional teams on product direction', 'Write clean, well-tested, and documented code', 'Participate in code reviews and technical discussions', 'Contribute to technical architecture and strategy'].map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  {r}
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-white mt-6">Requirements</h3>
            <ul className="space-y-2 text-zinc-400 text-sm">
              {['3+ years of professional software development experience', ...job.tags.map(t=>`Strong experience with ${t}`), 'Excellent communication and collaboration skills', 'Startup or high-growth company experience preferred'].map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-600 mt-2 flex-shrink-0"></div>
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {job.tags.map(t => (
              <span key={t} className="bg-background border border-border px-3 py-1 rounded-full text-xs text-zinc-300">{t}</span>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="card sticky top-24">
            {job.salary && (
              <div className="mb-5 pb-5 border-b border-border">
                <div className="text-xs text-zinc-500 mb-1">Salary Range</div>
                <div className="text-xl font-bold text-white font-mono">{job.salary}</div>
              </div>
            )}

            {user ? (
              <>
                <button className="btn-accent w-full justify-center mb-3">
                  <Send size={16} /> Apply Now
                </button>
                <button className="btn-outline w-full justify-center text-sm">
                  <BookmarkPlus size={16} /> Save Job
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-zinc-400 text-center mb-4">Sign in to apply or save this job</p>
                <Link to="/login" className="btn-accent w-full justify-center">Sign in to Apply</Link>
                <Link to="/signup" className="btn-outline w-full justify-center text-sm">Create Account</Link>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-border space-y-3 text-xs text-zinc-500">
              <div className="flex justify-between"><span>Posted</span><span className="text-zinc-300">2 days ago</span></div>
              <div className="flex justify-between"><span>Applications</span><span className="text-zinc-300">47</span></div>
              <div className="flex justify-between"><span>Experience</span><span className="text-zinc-300">3–7 years</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
