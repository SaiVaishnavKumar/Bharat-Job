import { useState } from 'react';
import { Plus, Trash2, Download, GripVertical } from 'lucide-react';

const INITIAL_RESUME = {
  name: 'Sai Vaishnav Kumar',
  title: 'Senior Full-Stack Developer',
  email: 'sai@example.com',
  phone: '+91 98765 43210',
  location: 'Hyderabad, IN',
  linkedin: 'linkedin.com/in/saivaishnav',
  summary: 'Ambitious full-stack developer with 5+ years building scalable web applications. Passionate about clean code, AI-powered tools, and delivering exceptional user experiences.',
  experience: [
    {
      id: 1, role: 'Senior Frontend Engineer', company: 'Vercel Labs', period: 'Jan 2024 – Present',
      bullets: ['Led migration of monolith to micro-frontends, reducing TTI by 42%', 'Mentored 4 junior engineers and established code review processes'],
    },
    {
      id: 2, role: 'Full-Stack Developer', company: 'Razorpay', period: 'Mar 2021 – Dec 2023',
      bullets: ['Built real-time payment dashboard serving 2M+ daily active users', 'Optimised PostgreSQL queries, cutting p99 latency from 800ms to 140ms'],
    },
  ],
  education: [
    { id: 1, degree: 'B.Tech in Computer Science', institution: 'BITS Pilani', year: '2017 – 2021', gpa: '8.9 / 10' },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'GraphQL'],
};

export default function ResumeBuilder() {
  const [resume, setResume] = useState(INITIAL_RESUME);
  const [newSkill, setNewSkill] = useState('');
  const [saved, setSaved] = useState(false);

  const update = (field, val) => setResume(prev => ({ ...prev, [field]: val }));

  const updateExp = (id, field, val) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, [field]: val } : e),
    }));
  };

  const addBullet = (id) => updateExp(id, 'bullets', [...resume.experience.find(e=>e.id===id).bullets, '']);
  const updateBullet = (id, i, val) => {
    const exp = resume.experience.find(e=>e.id===id);
    const bullets = [...exp.bullets];
    bullets[i] = val;
    updateExp(id, 'bullets', bullets);
  };
  const removeBullet = (id, i) => {
    const exp = resume.experience.find(e=>e.id===id);
    updateExp(id, 'bullets', exp.bullets.filter((_, j)=>j!==i));
  };

  const addExp = () => setResume(prev => ({
    ...prev,
    experience: [...prev.experience, { id: Date.now(), role: '', company: '', period: '', bullets: [''] }],
  }));

  const removeExp = (id) => setResume(prev => ({ ...prev, experience: prev.experience.filter(e=>e.id!==id) }));

  const addSkill = () => {
    if (!newSkill.trim()) return;
    setResume(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
    setNewSkill('');
  };

  const removeSkill = (i) => setResume(prev => ({ ...prev, skills: prev.skills.filter((_, j)=>j!==i) }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="px-6 md:px-12 py-16 max-w-7xl mx-auto w-full">
      <div className="flex justify-between items-start mb-10 flex-wrap gap-4">
        <div>
          <div className="section-label">Resume Builder</div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">Your living resume.</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={handleSave} className={`btn-primary text-sm ${saved ? 'bg-green-600 hover:bg-green-600' : ''}`}>
            {saved ? '✓ Saved!' : 'Save Resume'}
          </button>
          <button className="btn-outline text-sm">
            <Download size={15} /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* ── Editor ── */}
        <div className="space-y-6">
          {/* Personal Info */}
          <div className="card space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-border pb-3">Personal Info</h2>
            {[
              { label: 'Full Name', field: 'name' },
              { label: 'Job Title', field: 'title' },
              { label: 'Email', field: 'email' },
              { label: 'Phone', field: 'phone' },
              { label: 'Location', field: 'location' },
              { label: 'LinkedIn', field: 'linkedin' },
            ].map(({ label, field }) => (
              <div key={field}>
                <label className="text-xs text-zinc-500 mb-1 block">{label}</label>
                <input
                  className="input-field text-sm"
                  value={resume[field]}
                  onChange={e => update(field, e.target.value)}
                />
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="card space-y-3">
            <h2 className="text-lg font-bold text-white border-b border-border pb-3">Summary</h2>
            <textarea
              rows={4}
              className="input-field text-sm resize-none"
              value={resume.summary}
              onChange={e => update('summary', e.target.value)}
            />
          </div>

          {/* Experience */}
          <div className="card space-y-4">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h2 className="text-lg font-bold text-white">Experience</h2>
              <button onClick={addExp} className="text-xs text-primary hover:text-primary-hover flex items-center gap-1">
                <Plus size={14} /> Add Role
              </button>
            </div>
            {resume.experience.map((exp) => (
              <div key={exp.id} className="border border-border rounded-lg p-4 space-y-3 bg-background/50">
                <div className="flex justify-between">
                  <span className="text-xs text-zinc-500">Role</span>
                  <button onClick={() => removeExp(exp.id)} className="text-zinc-600 hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
                {[
                  { placeholder: 'Job Title', field: 'role' },
                  { placeholder: 'Company', field: 'company' },
                  { placeholder: 'Jan 2022 – Present', field: 'period' },
                ].map(({ placeholder, field }) => (
                  <input key={field} className="input-field text-sm" placeholder={placeholder} value={exp[field]} onChange={e => updateExp(exp.id, field, e.target.value)} />
                ))}
                <div className="space-y-2">
                  {exp.bullets.map((b, i) => (
                    <div key={i} className="flex gap-2 items-start">
                      <span className="text-primary mt-3 flex-shrink-0">•</span>
                      <input className="input-field text-sm" value={b} onChange={e => updateBullet(exp.id, i, e.target.value)} placeholder="Achievement or responsibility…" />
                      <button onClick={() => removeBullet(exp.id, i)} className="text-zinc-600 hover:text-red-400 mt-3 flex-shrink-0"><Trash2 size={13} /></button>
                    </div>
                  ))}
                  <button onClick={() => addBullet(exp.id)} className="text-xs text-primary hover:text-primary-hover flex items-center gap-1 mt-1">
                    <Plus size={13} /> Add bullet
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="card space-y-4">
            <h2 className="text-lg font-bold text-white border-b border-border pb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((s, i) => (
                <span key={i} className="flex items-center gap-1.5 bg-background border border-border text-zinc-300 text-xs px-3 py-1.5 rounded-full">
                  {s}
                  <button onClick={() => removeSkill(i)} className="text-zinc-600 hover:text-red-400"><X2 /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input className="input-field text-sm flex-1" placeholder="Add a skill…" value={newSkill} onChange={e => setNewSkill(e.target.value)} onKeyDown={e => e.key==='Enter' && addSkill()} />
              <button onClick={addSkill} className="btn-outline text-sm px-3 py-2.5"><Plus size={16} /></button>
            </div>
          </div>
        </div>

        {/* ── Live Preview ── */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="bg-white text-black rounded-xl p-8 shadow-2xl shadow-black/50 text-sm leading-relaxed font-sans">
            <div className="border-b border-gray-200 pb-5 mb-5">
              <h2 className="text-2xl font-bold text-black mb-0.5">{resume.name || 'Your Name'}</h2>
              <p className="text-gray-500 text-sm mb-3">{resume.title}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                {resume.email && <span>{resume.email}</span>}
                {resume.phone && <span>{resume.phone}</span>}
                {resume.location && <span>{resume.location}</span>}
                {resume.linkedin && <span>{resume.linkedin}</span>}
              </div>
            </div>

            {resume.summary && (
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Summary</h3>
                <p className="text-gray-700 text-xs leading-relaxed">{resume.summary}</p>
              </div>
            )}

            {resume.experience.length > 0 && (
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Experience</h3>
                {resume.experience.map(exp => (
                  <div key={exp.id} className="mb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-bold text-black text-sm">{exp.role || 'Role'}</span>
                        <span className="text-gray-500"> · {exp.company || 'Company'}</span>
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0">{exp.period}</span>
                    </div>
                    <ul className="mt-1.5 space-y-1">
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} className="text-xs text-gray-600 pl-3 relative before:content-['•'] before:absolute before:left-0 before:text-gray-400">{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {resume.skills.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {resume.skills.map(s => (
                    <span key={s} className="bg-gray-100 border border-gray-200 text-gray-700 text-[10px] px-2 py-0.5 rounded">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Tiny X component to avoid extra import
function X2() {
  return <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
}
