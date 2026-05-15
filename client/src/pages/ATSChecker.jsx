import { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle, X, ChevronDown, ArrowRight } from 'lucide-react';

const SAMPLE_ANALYSIS = {
  score: 72,
  matchedKeywords: ['React', 'JavaScript', 'TypeScript', 'REST API', 'Agile', 'Git'],
  missingKeywords: ['GraphQL', 'Docker', 'AWS', 'Next.js', 'CI/CD'],
  suggestions: [
    'Add quantifiable achievements (e.g. "improved load time by 40%")',
    'Mention specific tools used for CI/CD pipelines',
    'Add a project showcasing GraphQL experience',
    'Include AWS certifications or projects',
    'Strengthen your summary with target role keywords',
  ],
  sections: [
    { name: 'Contact Info', score: 100, status: 'good' },
    { name: 'Summary / Objective', score: 60, status: 'warning' },
    { name: 'Work Experience', score: 80, status: 'good' },
    { name: 'Skills', score: 70, status: 'warning' },
    { name: 'Education', score: 90, status: 'good' },
    { name: 'Projects', score: 50, status: 'bad' },
  ],
};

export default function ATSChecker() {
  const [jobDesc, setJobDesc] = useState('');
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    const allowed = ['application/pdf', 'text/plain', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowed.includes(f.type)) {
      alert('Please upload a PDF, DOC, DOCX, or TXT file.');
      return;
    }
    setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const analyse = () => {
    if (!file || !jobDesc.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(SAMPLE_ANALYSIS);
      setLoading(false);
    }, 2000);
  };

  const scoreColor = (s) => s >= 75 ? 'text-green-400' : s >= 50 ? 'text-yellow-400' : 'text-red-400';
  const scoreBg   = (s) => s >= 75 ? 'bg-green-400' : s >= 50 ? 'bg-yellow-400' : 'bg-red-400';

  return (
    <div className="px-6 md:px-12 py-16 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="mb-12">
        <div className="section-label">ATS Resume Checker</div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3">
          Score your resume against any job.
        </h1>
        <p className="text-zinc-400 max-w-xl">
          Upload your resume and paste a job description. Our AI will score it, highlight missing keywords, and give you actionable improvements.
        </p>
      </div>

      {!result ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Resume */}
          <div>
            <label className="block text-sm font-medium text-white mb-3">
              1. Upload Your Resume
            </label>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current.click()}
              className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all ${
                dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-zinc-500 hover:bg-surface'
              }`}
            >
              <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" onChange={e => handleFile(e.target.files[0])} />
              {file ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText size={32} className="text-primary" />
                  <div className="text-left">
                    <p className="font-medium text-white">{file.name}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{(file.size / 1024).toFixed(1)} KB</p>
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); setFile(null); }}
                    className="ml-auto text-zinc-500 hover:text-red-400 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              ) : (
                <>
                  <Upload size={36} className="mx-auto text-zinc-600 mb-4" />
                  <p className="text-white font-medium mb-1">Drop your resume here</p>
                  <p className="text-zinc-500 text-sm">PDF, DOC, DOCX, or TXT · max 5 MB</p>
                  <div className="mt-4 inline-flex items-center gap-2 border border-border text-xs text-zinc-400 px-4 py-2 rounded-lg">
                    <Upload size={13} /> Browse files
                  </div>
                </>
              )}
            </div>
            <img src="/ats_checker_bg.png" alt="" className="mt-4 w-full h-32 object-cover rounded-xl opacity-20 grayscale" />
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-sm font-medium text-white mb-3">2. Paste Job Description</label>
            <textarea
              rows={16}
              value={jobDesc}
              onChange={e => setJobDesc(e.target.value)}
              placeholder="Paste the full job description here…"
              className="input-field resize-none text-sm leading-relaxed h-64"
            />
            <p className="text-xs text-zinc-600 mt-2">{jobDesc.length} characters</p>
          </div>

          <div className="lg:col-span-2">
            <button
              onClick={analyse}
              disabled={!file || !jobDesc.trim() || loading}
              className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analysing…</>
              ) : (
                <>Analyse Resume <ArrowRight size={16} /></>
              )}
            </button>
          </div>
        </div>
      ) : (
        /* ── Results ── */
        <div className="space-y-8">
          <button onClick={() => setResult(null)} className="text-sm text-zinc-400 hover:text-white flex items-center gap-1 transition-colors">
            ← Analyse another resume
          </button>

          {/* Score Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="card md:col-span-1 flex flex-col items-center justify-center py-10">
              <div className={`text-7xl font-bold mb-2 ${scoreColor(result.score)}`}>{result.score}</div>
              <div className="text-zinc-400 text-sm">ATS Score</div>
              <div className="w-full bg-border rounded-full h-2 mt-6">
                <div className={`h-2 rounded-full transition-all duration-1000 ${scoreBg(result.score)}`} style={{ width: `${result.score}%` }}></div>
              </div>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 gap-4">
              {/* Section scores */}
              {result.sections.map(s => (
                <div key={s.name} className="flex items-center gap-4">
                  <span className="text-sm text-zinc-300 w-44 flex-shrink-0">{s.name}</span>
                  <div className="flex-1 bg-border rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${scoreBg(s.score)}`} style={{ width: `${s.score}%` }}></div>
                  </div>
                  <span className={`text-xs font-mono w-8 text-right ${scoreColor(s.score)}`}>{s.score}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle size={18} className="text-green-400" />
                <h3 className="font-semibold text-white">Matched Keywords</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.matchedKeywords.map(k => (
                  <span key={k} className="bg-green-950/50 border border-green-800/50 text-green-300 text-xs px-3 py-1 rounded-full">{k}</span>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle size={18} className="text-red-400" />
                <h3 className="font-semibold text-white">Missing Keywords</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.missingKeywords.map(k => (
                  <span key={k} className="bg-red-950/50 border border-red-800/50 text-red-300 text-xs px-3 py-1 rounded-full">{k}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <div className="card">
            <h3 className="font-semibold text-white mb-5 flex items-center gap-2">
              <ChevronDown size={18} className="text-primary" /> Actionable Suggestions
            </h3>
            <ol className="space-y-3">
              {result.suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="text-primary font-bold flex-shrink-0">{i + 1}.</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
