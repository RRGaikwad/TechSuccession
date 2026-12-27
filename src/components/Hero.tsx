import { ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';
import { brand } from '../content/siteContent';
import { buildWhatsAppUrl, formatDisplayPhone, formatTelHref } from '../utils/contact';
import { ButtonLink } from './ui/Button';

export default function Hero() {
  const { contactInfo, services } = usePortfolio();

  const whatsappNumber = contactInfo.whatsapp || brand.whatsappFallback;
  const displayPhone = formatDisplayPhone(contactInfo.phone || brand.phoneDisplayFallback);
  const telHref = formatTelHref(contactInfo.phone || brand.whatsappFallback);
  const whatsappHref = buildWhatsAppUrl(whatsappNumber, brand.defaultWhatsAppMessage);

  // Pull real starting prices dynamically if present in Firestore services
  const lowestPricedService = services.find((s) => s.price.trim().startsWith('₹'));
  const startingPriceText = lowestPricedService
    ? `Websites start from ${lowestPricedService.price}.`
    : 'Websites start from ₹7,999.';

  const trustPoints = [
    {
      label: '01',
      title: 'Clear starting prices',
      detail: `${startingPriceText} Written scope and quote before any work begins.`,
    },
    {
      label: '02',
      title: 'Built around your workflow',
      detail: 'We study how your counter, staff and customers operate, then build only what helps.',
    },
    {
      label: '03',
      title: 'Support after launch',
      detail: 'Includes 1 to 3 months of post-launch support depending on the package you choose.',
    },
    {
      label: '04',
      title: 'Direct access to the team',
      detail: `Speak with us directly on WhatsApp or call. Available ${brand.hoursDisplay}.`,
    },
  ];

  return (
    <section id="hero" className="pt-12 pb-16 md:pt-20 md:pb-24 bg-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: clear headline, value proposition & actions */}
          <div className="lg:col-span-7">
            <h1 className="font-heading font-semibold text-ink text-[2.25rem] sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-tight max-w-2xl">
              Software that runs your shop, class or restaurant.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-grey leading-relaxed max-w-xl">
              We build websites, progressive web apps, Android apps, AI automation and custom business software for local businesses in India.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <ButtonLink
                variant="primary"
                href="#contact"
                onClick={() => trackEvent('cta_click', { label: 'Hero - Discuss your project' })}
              >
                Discuss your project
              </ButtonLink>
              <ButtonLink
                variant="secondary"
                href="#projects"
                onClick={() => trackEvent('cta_click', { label: 'Hero - See our work' })}
              >
                See our work
              </ButtonLink>
              <ButtonLink
                variant="whatsapp"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { label: 'Hero - WhatsApp us' })}
              >
                WhatsApp us
              </ButtonLink>
            </div>

            <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center gap-y-2 gap-x-6 text-sm text-grey">
              <a
                href={telHref}
                className="inline-flex items-center min-h-[32px] font-mono text-xs sm:text-sm text-ink hover:text-cobalt transition-colors duration-150 w-fit"
              >
                {displayPhone}
              </a>
              <span className="hidden sm:inline text-line" aria-hidden="true">|</span>
              <span className="font-mono text-xs sm:text-sm text-grey">{brand.hoursDisplay}</span>
            </div>
          </div>

          {/* Right column: honest trust & engagement ledger */}
          <aside
            aria-label="How we work with you"
            className="lg:col-span-5 bg-surface border border-line rounded-lg overflow-hidden"
          >
            <div className="px-5 sm:px-6 py-3.5 border-b border-line bg-paper flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-grey">
                What to expect
              </span>
              <span className="font-mono text-[11px] text-ink">
                No hidden terms
              </span>
            </div>

            <ul className="divide-y divide-line">
              {trustPoints.map((point) => (
                <li key={point.label} className="px-5 sm:px-6 py-4 flex items-start gap-4">
                  <span className="font-mono text-xs text-cobalt pt-0.5 shrink-0">
                    {point.label}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-heading text-base font-semibold text-ink leading-snug">
                      {point.title}
                    </h2>
                    <p className="mt-1 text-sm text-grey leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="px-5 sm:px-6 py-3.5 border-t border-line bg-paper">
              <a
                href="#services"
                className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-ink hover:text-cobalt transition-colors duration-150"
              >
                <span>See services and starting prices</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
