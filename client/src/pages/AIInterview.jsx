import { useState } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, Send, RotateCcw } from 'lucide-react';

const INTERVIEW_TYPES = [
  { id: 'behavioral', label: 'Behavioural', desc: 'Tell me about yourself, leadership, conflict resolution' },
  { id: 'technical', label: 'Technical', desc: 'Coding problems, system design, architecture' },
  { id: 'hr', label: 'HR Round', desc: 'Salary, career goals, company culture fit' },
];

const QUESTIONS = {
  behavioral: [
    "Tell me about yourself and your professional journey.",
    "Describe a time you faced a major challenge at work. How did you handle it?",
    "What's your greatest professional achievement so far?",
    "How do you handle conflict with a team member?",
    "Where do you see yourself in 5 years?",
  ],
  technical: [
    "Explain the difference between REST and GraphQL APIs.",
    "How does the React reconciliation algorithm work?",
    "Describe how you'd design a URL shortener at scale.",
    "What are the SOLID principles? Give a real-world example.",
    "How would you optimize a slow database query?",
  ],
  hr: [
    "Why are you looking for a new opportunity?",
    "What are your salary expectations?",
    "Why do you want to work at our company specifically?",
    "How do you stay up-to-date with industry trends?",
    "What are your biggest strengths and weaknesses?",
  ],
};

const FEEDBACK = [
  "Great answer! You clearly explained your role and key impact.",
  "Good structure. Try to quantify your achievements more (e.g. '30% faster').",
  "Your answer showed good self-awareness. Add a specific example next time.",
  "Solid response. Consider using the STAR method for even clearer storytelling.",
  "Well articulated. You could expand on the outcome of your actions.",
];

export default function AIInterview() {
  const [stage, setStage] = useState('setup');     // setup | interview | review
  const [type, setType] = useState('behavioral');
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [micOn, setMicOn] = useState(false);
  const [camOn, setCamOn] = useState(false);
  const [recording, setRecording] = useState(false);

  const questions = QUESTIONS[type];
  const totalQ = questions.length;

  const startInterview = () => {
    setQIndex(0);
    setAnswers([]);
    setCurrentAnswer('');
    setStage('interview');
  };

  const submitAnswer = () => {
    if (!currentAnswer.trim()) return;
    const feedback = FEEDBACK[Math.floor(Math.random() * FEEDBACK.length)];
    setAnswers([...answers, { q: questions[qIndex], a: currentAnswer, feedback }]);
    setCurrentAnswer('');

    if (qIndex + 1 >= totalQ) {
      setStage('review');
    } else {
      setQIndex(qIndex + 1);
    }
  };

  const toggleRecording = () => {
    setRecording(!recording);
    setMicOn(!recording);
    if (!recording) {
      // Simulate voice recognition typing
      setTimeout(() => {
        setCurrentAnswer(prev => prev + (prev ? ' ' : '') + 'I believe my greatest strength is my ability to adapt quickly to new challenges…');
        setRecording(false);
        setMicOn(false);
      }, 3000);
    }
  };

  return (
    <div className="px-6 md:px-12 py-16 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="mb-10">
        <div className="section-label">AI Interview Simulator</div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3">
          Practice like it's the real thing.
        </h1>
        <p className="text-zinc-400 max-w-xl">
          Live mock interviews powered by AI. Behavioural, technical, and HR rounds with instant feedback after every answer.
        </p>
      </div>

      {/* ── Setup Stage ── */}
      {stage === 'setup' && (
        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-white mb-5">Choose Interview Type</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {INTERVIEW_TYPES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={`card text-left transition-all ${
                    type === t.id
                      ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
                      : 'hover:border-zinc-500'
                  }`}
                >
                  <div className={`text-xs font-semibold tracking-widest uppercase mb-2 ${type === t.id ? 'text-primary' : 'text-zinc-500'}`}>
                    Round
                  </div>
                  <div className="text-lg font-bold text-white mb-1">{t.label}</div>
                  <div className="text-xs text-zinc-500 leading-relaxed">{t.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Preview image */}
          <div className="relative rounded-2xl overflow-hidden h-56 border border-border">
            <img src="/ai_interview_bg.png" alt="AI Interview" className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent flex items-center px-10">
              <div>
                <p className="text-xs text-primary font-semibold tracking-widest uppercase mb-2">AI-Powered</p>
                <p className="text-2xl font-serif font-bold text-white">{totalQ} questions · Instant feedback</p>
                <p className="text-zinc-400 text-sm mt-2">Realistic simulation of a real {INTERVIEW_TYPES.find(t2=>t2.id===type)?.label} interview</p>
              </div>
            </div>
          </div>

          <button onClick={startInterview} className="btn-primary">
            Start Interview →
          </button>
        </div>
      )}

      {/* ── Interview Stage ── */}
      {stage === 'interview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Webcam panel */}
          <div className="lg:col-span-1 space-y-4">
            <div className="aspect-[4/3] bg-surface border border-border rounded-xl overflow-hidden relative flex items-center justify-center">
              {camOn ? (
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center text-zinc-500 text-sm">
                  Camera feed (simulated)
                </div>
              ) : (
                <div className="text-center text-zinc-600">
                  <Video size={32} className="mx-auto mb-2 opacity-30" />
                  <span className="text-xs">Camera off</span>
                </div>
              )}
              {recording && (
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-xs text-red-400 font-medium">REC</span>
                </div>
              )}
            </div>

            {/* AI avatar */}
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border relative">
              <img src="/ai_interview_bg.png" alt="AI Interviewer" className="w-full h-full object-cover opacity-70" />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-end pb-4">
                <span className="text-xs text-zinc-300 font-medium">AI Interviewer</span>
                {recording && (
                  <div className="flex items-end gap-0.5 h-6 mt-1">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className={`w-1 bg-primary rounded-full wave-bar-${i}`}></div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => setMicOn(!micOn)} className={`p-3 rounded-full border transition-all ${micOn ? 'bg-primary border-primary text-white' : 'border-border text-zinc-500 hover:border-zinc-500'}`}>
                {micOn ? <Mic size={18} /> : <MicOff size={18} />}
              </button>
              <button onClick={() => setCamOn(!camOn)} className={`p-3 rounded-full border transition-all ${camOn ? 'bg-accent border-accent text-white' : 'border-border text-zinc-500 hover:border-zinc-500'}`}>
                {camOn ? <Video size={18} /> : <VideoOff size={18} />}
              </button>
              <button onClick={() => setStage('review')} className="p-3 rounded-full border border-red-800 text-red-400 hover:bg-red-950/50 transition-all">
                <PhoneOff size={18} />
              </button>
            </div>
          </div>

          {/* Question + Answer */}
          <div className="lg:col-span-2 space-y-5">
            {/* Progress */}
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Question {qIndex + 1} of {totalQ}</span>
              <span className="text-primary font-semibold">{INTERVIEW_TYPES.find(t=>t.id===type)?.label} Round</span>
            </div>
            <div className="w-full bg-border rounded-full h-1">
              <div className="bg-primary h-1 rounded-full transition-all duration-500" style={{ width: `${((qIndex) / totalQ) * 100}%` }}></div>
            </div>

            <div className="card bg-surface">
              <div className="text-xs text-zinc-500 mb-2 font-semibold uppercase tracking-wide">AI Interviewer asks:</div>
              <p className="text-xl font-serif font-bold text-white leading-snug">{questions[qIndex]}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">Your Answer</label>
              <textarea
                rows={6}
                value={currentAnswer}
                onChange={e => setCurrentAnswer(e.target.value)}
                placeholder="Type your answer here, or click the mic to use voice…"
                className="input-field resize-none text-sm leading-relaxed"
              />
            </div>

            <div className="flex gap-3 flex-wrap">
              <button
                onClick={toggleRecording}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                  recording
                    ? 'bg-red-950/50 border-red-700 text-red-400 pulse-glow'
                    : 'border-border text-zinc-400 hover:border-zinc-500 hover:text-white'
                }`}
              >
                {recording ? <><MicOff size={16} /> Stop Recording</> : <><Mic size={16} /> Use Voice</>}
              </button>
              <button
                onClick={submitAnswer}
                disabled={!currentAnswer.trim()}
                className="btn-accent disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send size={16} />
                {qIndex + 1 >= totalQ ? 'Submit & Finish' : 'Next Question'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Review Stage ── */}
      {stage === 'review' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold text-white">Interview Review</h2>
            <button onClick={() => setStage('setup')} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
              <RotateCcw size={16} /> Restart
            </button>
          </div>

          {/* Overall score */}
          <div className="card flex items-center gap-6">
            <div className="text-6xl font-bold text-primary">
              {Math.round((answers.length / totalQ) * 100)}%
            </div>
            <div>
              <div className="text-white font-semibold mb-1">Overall Performance</div>
              <div className="text-zinc-400 text-sm">
                You answered {answers.length} of {totalQ} questions.{' '}
                {answers.length === totalQ ? 'Great job completing the full round!' : 'Keep practising to improve!'}
              </div>
            </div>
          </div>

          {/* Per-question feedback */}
          <div className="space-y-5">
            {answers.map((item, i) => (
              <div key={i} className="card space-y-3">
                <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">Q{i+1}</div>
                <p className="font-serif font-bold text-white text-lg">{item.q}</p>
                <div className="border-l-2 border-border pl-4">
                  <div className="text-xs text-zinc-500 mb-1">Your answer:</div>
                  <p className="text-sm text-zinc-300 leading-relaxed">{item.a}</p>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-3">
                  <div className="text-xs text-primary font-semibold mb-1">AI Feedback</div>
                  <p className="text-sm text-zinc-300">{item.feedback}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
