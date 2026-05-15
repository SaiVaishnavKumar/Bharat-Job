import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pricingPlans } from '../data/mockData';

export default function Pricing() {
  return (
    <div className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="mb-16 text-center">
        <div className="section-label mb-3">Upgrade</div>
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
          Pricing that <br />
          <em className="text-primary not-italic">respects</em> your career.
        </h1>
        <p className="text-zinc-400 text-lg max-w-md mx-auto">
          Free for browsing & applying. Go premium for AI-powered career tools.
        </p>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {pricingPlans.map(plan => (
          <div
            key={plan.id}
            className={`rounded-xl border p-8 flex flex-col relative ${
              plan.popular
                ? 'bg-white border-white shadow-2xl shadow-white/10 scale-[1.03]'
                : 'bg-surface border-border'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="bg-primary text-white text-xs font-bold px-4 py-1 rounded-full tracking-wide uppercase">
                  Most Popular
                </span>
              </div>
            )}

            <div className={`mb-6 ${plan.popular ? 'text-gray-500' : 'text-zinc-500'}`}>
              <div className="text-xs font-semibold tracking-widest uppercase mb-3">{plan.title}</div>
              <div className="flex items-end gap-1">
                <span className={`text-5xl font-bold tracking-tighter ${plan.popular ? 'text-black' : 'text-white'}`}>
                  {plan.price}
                </span>
                <span className="text-sm mb-2">{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map(feature => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    plan.popular ? 'bg-black text-white' : 'bg-primary/20 border border-primary/40'
                  }`}>
                    <Check size={10} className={plan.popular ? 'text-white' : 'text-primary'} />
                  </div>
                  <span className={plan.popular ? 'text-gray-700' : 'text-zinc-400'}>{feature}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/signup"
              className={`w-full text-center py-3 rounded-lg font-semibold transition-all ${
                plan.popular
                  ? 'bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/20'
                  : 'bg-accent hover:bg-accent-hover text-white'
              }`}
            >
              {plan.buttonText}
            </Link>
          </div>
        ))}
      </div>

      {/* FAQ-style note */}
      <div className="mt-20 border-t border-border pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-zinc-400">
        {[
          ['Cancel anytime', 'No lock-in. Downgrade or cancel your subscription at any time from your account settings.'],
          ['All plans include free tier', 'You can browse and apply to jobs for free. Premium unlocks AI-powered career tools.'],
          ['Secure payments', 'All payments are processed securely via Stripe. We never store your card details.'],
        ].map(([title, desc]) => (
          <div key={title}>
            <div className="font-semibold text-white mb-2">{title}</div>
            <p className="leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
