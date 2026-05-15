import { useState, useRef, useEffect } from 'react';
import { Send, BrainCircuit, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const INITIAL_MESSAGES = [
  {
    from: 'ai',
    text: "Hi! I'm your AI Career Mentor. I'm here to help you with career advice, salary negotiation, role transitions, interview prep, and more. What's on your mind today?",
  },
];

const SUGGESTIONS = [
  "How do I negotiate a higher salary?",
  "I want to transition from backend to product management",
  "What skills should I learn for a senior frontend role?",
  "Help me write a professional summary for my resume",
  "How do I prepare for a FAANG interview?",
];

const AI_RESPONSES = {
  default: [
    "That's a great question! Based on your career stage, I'd recommend focusing on demonstrating measurable impact in your current role first. Quantify your achievements — for example, 'reduced API latency by 40%' speaks far louder than a list of technologies.",
    "Here's my take: the best career moves come from building T-shaped skills — deep expertise in one domain, with broad knowledge across related areas. Which area do you feel most confident in right now?",
    "Absolutely. For a role transition like this, the key is building a portfolio that bridges your current experience with the target role. Start with side projects that demonstrate the new skills, and get 1–2 mentors who are already in that role.",
    "Great career question! The market right now rewards engineers who can communicate technical decisions to non-technical stakeholders. Consider getting a project management certification or leading a cross-functional project in your current role.",
    "For salary negotiation, always anchor high and justify it with market data. Use levels.fyi or Glassdoor to benchmark. Come prepared with 2–3 specific accomplishments. And remember — the offer isn't final until you've negotiated at least once.",
  ],
};

export default function AIMentor() {
  const { user } = useAuth();
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    const userMsg = text || input;
    if (!userMsg.trim()) return;
    setInput('');
    setMessages(prev => [...prev, { from: 'user', text: userMsg }]);
    setLoading(true);

    setTimeout(() => {
      const responses = AI_RESPONSES.default;
      const reply = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, { from: 'ai', text: reply }]);
      setLoading(false);
    }, 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-73px)] max-w-3xl mx-auto px-4 md:px-6 py-6">
      {/* Header */}
      <div className="pb-6 border-b border-border mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <BrainCircuit size={20} className="text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">AI Career Mentor</h1>
            <div className="flex items-center gap-1.5 text-xs text-green-400">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
              Online · Powered by AI
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.from === 'ai' && (
              <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mr-2 flex-shrink-0 mt-1">
                <Sparkles size={13} className="text-primary" />
              </div>
            )}
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.from === 'user'
                  ? 'bg-accent text-white rounded-br-sm'
                  : 'bg-surface border border-border text-zinc-200 rounded-bl-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mr-2 flex-shrink-0">
              <Sparkles size={13} className="text-primary" />
            </div>
            <div className="bg-surface border border-border px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="text-xs border border-border text-zinc-400 hover:border-primary/50 hover:text-primary px-3 py-1.5 rounded-full transition-all"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="border-t border-border pt-4">
        <div className="flex gap-3">
          <textarea
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your mentor anything…"
            className="input-field resize-none text-sm flex-1 py-3"
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="bg-accent hover:bg-accent-hover text-white p-3 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="text-xs text-zinc-600 mt-2 text-center">Press Enter to send · Shift+Enter for new line</p>
      </div>
    </div>
  );
}
