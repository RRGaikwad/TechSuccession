import { ArrowRight, MessageCircle, Eye } from 'lucide-react';
import dashboardMockup from '../assets/images/dashboard-mockup.png';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';

export default function Hero() {
  const { contactInfo } = usePortfolio();

  return (
    <section className="relative min-h-screen flex items-center bg-canvas bg-grid overflow-hidden pt-24 pb-12">
      {/* Subtle Warm Ambient Accents */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-warm/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="animate-fade-in text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border-warm shadow-sm mb-6">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-sm text-ink-muted font-medium">Available for new projects</span>
            </div>

            <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl xl:text-[3.75rem] font-extrabold font-heading leading-[1.12] tracking-tight mb-6 text-ink">
              <span>AI-Powered Apps</span>
              <br />
              <span>&amp; Software For</span>
              <br />
              <span className="text-brand">Modern Businesses</span>
            </h1>

            <p className="text-lg sm:text-xl text-ink-muted max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0">
              Helping businesses automate operations with websites, Android apps, PWAs &amp; AI-powered systems.{' '}
              <span className="text-ink font-semibold">Fast delivery. Affordable pricing.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start">
              <a
                href="#contact"
                onClick={() => trackEvent('cta_click', { label: 'Hero - Book Consultation' })}
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-brand hover:bg-brand-hover text-white font-semibold rounded-2xl shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/25 transition-all duration-300 text-base"
              >
                Book Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#projects"
                onClick={() => trackEvent('cta_click', { label: 'Hero - View Projects' })}
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-surface border border-border-warm text-ink font-semibold rounded-2xl hover:border-brand/40 hover:bg-sand/50 transition-all duration-300 text-base shadow-sm"
              >
                <Eye className="w-5 h-5 text-brand" />
                View Projects
              </a>
              <a
                href={`https://wa.me/91${contactInfo.whatsapp}?text=Hi%2C%20I%20need%20a%20business%20app`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { label: 'Hero - WhatsApp Me' })}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#25D366]/10 border border-[#25D366]/35 text-[#128C4A] font-semibold rounded-2xl hover:bg-[#25D366]/20 transition-all duration-300 text-base"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Me
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-12 pt-8 border-t border-border-warm">
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-ink font-heading tabular-nums">50+</div>
                <div className="text-[10px] sm:text-xs text-ink-subtle mt-1 uppercase tracking-wider font-semibold">Projects</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-ink font-heading tabular-nums">30+</div>
                <div className="text-[10px] sm:text-xs text-ink-subtle mt-1 uppercase tracking-wider font-semibold">Clients</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-warm font-heading tabular-nums">1-7</div>
                <div className="text-[10px] sm:text-xs text-ink-subtle mt-1 uppercase tracking-wider font-semibold">Days Delivery</div>
              </div>
            </div>
          </div>

          {/* Right - Dashboard Mockup */}
          <div className="relative animate-float hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden border border-border-warm bg-surface p-2 glow-strong">
              <img
                src={dashboardMockup}
                alt="Business Dashboard Preview"
                className="w-full rounded-2xl"
              />
            </div>
            {/* Floating badge bottom-left */}
            <div className="absolute -bottom-5 -left-5 card-surface rounded-2xl px-5 py-3.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/12 flex items-center justify-center">
                <span className="text-brand text-lg font-bold">✓</span>
              </div>
              <div>
                <div className="text-sm font-bold text-ink">AI-Powered</div>
                <div className="text-xs text-ink-subtle">Smart Automation</div>
              </div>
            </div>
            {/* Floating badge top-right */}
            <div className="absolute -top-5 -right-5 card-surface rounded-2xl px-5 py-3.5">
              <div className="text-sm font-bold text-ink flex items-center gap-1.5">
                <span className="text-amber-warm">⚡</span> Fast Delivery
              </div>
              <div className="text-xs text-ink-subtle font-medium">1-7 Days</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
