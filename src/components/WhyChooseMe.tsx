import { Zap, IndianRupee, Smartphone, Target } from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'AI-Assisted Fast Delivery',
    description: 'Projects completed faster than traditional agencies. Most projects delivered within 1–7 days.',
    stat: '3x Faster',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: IndianRupee,
    title: 'Affordable Custom Solutions',
    description: 'Get custom-built systems without the huge agency pricing. Premium quality at freelancer rates.',
    stat: '60% Savings',
    color: 'from-emerald-600 to-teal-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Every application built for smartphone users first. Your customers browse on mobile — we design for that.',
    stat: '100% Responsive',
    color: 'from-teal-700 to-emerald-500',
  },
  {
    icon: Target,
    title: 'Business-Focused Development',
    description: 'Software designed around real business operations, not just code. We solve problems, not just build features.',
    stat: 'ROI Driven',
    color: 'from-slate-700 to-slate-900',
  },
];

export default function WhyChooseMe() {
  return (
    <section className="py-20 md:py-28 relative bg-sand border-y border-border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full pill-badge text-brand text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ink mb-4 tracking-tight">
            Why Businesses <span className="text-brand">Trust Us</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-2xl mx-auto">
            We're not just developers. We're business solution architects who understand your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="card-surface rounded-2xl p-8 hover-lift group">
              <div className="flex items-start gap-5">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${reason.color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                  <reason.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-ink font-heading">
                      {reason.title}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${reason.color} text-white`}>
                      {reason.stat}
                    </span>
                  </div>
                  <p className="text-ink-muted leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
