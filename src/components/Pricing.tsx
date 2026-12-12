import { Check, ArrowRight, Star } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';

export default function Pricing() {
  const { pricingPlans } = usePortfolio();

  return (
    <section id="pricing" className="py-20 md:py-28 relative bg-sand border-y border-border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full pill-badge text-brand text-sm font-semibold mb-4">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ink mb-4 tracking-tight">
            Simple, <span className="text-brand">Honest Pricing</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-2xl mx-auto">
            No hidden charges. No surprise fees. Know exactly what you're paying for.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id || plan.name}
              className={`relative card-surface rounded-2xl p-6 hover-lift flex flex-col ${
                plan.popular ? 'ring-2 ring-brand glow' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-amber-warm rounded-full text-xs font-bold text-white flex items-center gap-1 shadow-sm whitespace-nowrap">
                  <Star className="w-3 h-3 fill-white" /> Most Popular
                </div>
              )}

              <div className={`inline-flex w-fit px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${plan.color} text-white mb-4`}>
                {plan.name}
              </div>

              <div className="mb-1">
                <span className="text-3xl font-extrabold text-ink font-heading tabular-nums">{plan.price}</span>
                <span className="text-ink-subtle text-sm ml-1">/ {plan.period}</span>
              </div>
              <p className="text-sm text-ink-muted mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-ink-muted">
                    <Check className="w-4 h-4 text-brand flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={() => trackEvent('cta_click', { label: `Pricing - ${plan.name}` })}
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular
                    ? 'bg-brand hover:bg-brand-hover text-white shadow-md shadow-brand/20'
                    : 'bg-sand/70 border border-border-warm text-ink hover:border-brand/40 hover:bg-sand'
                }`}
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        {/* AI Automation Custom */}
        <div className="mt-8 card-surface rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-ink font-heading mb-2">
                🤖 AI Business Automation
              </h3>
              <p className="text-ink-muted">
                Need AI chatbots, lead automation, or smart workflows? Every business is different — let's discuss your needs.
              </p>
            </div>
            <a
              href="#contact"
              onClick={() => trackEvent('cta_click', { label: 'Pricing - AI Automation' })}
              className="whitespace-nowrap inline-flex items-center gap-2 px-8 py-4 bg-amber-warm hover:bg-amber-hover text-white font-bold rounded-2xl shadow-md shadow-amber-warm/20 transition-all text-base"
            >
              Get Custom Quote <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
