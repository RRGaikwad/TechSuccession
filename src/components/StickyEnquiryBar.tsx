import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';
import { brand } from '../content/siteContent';
import { buildWhatsAppUrl } from '../utils/contact';
import { ButtonLink } from './ui/Button';

export default function StickyEnquiryBar() {
  const { contactInfo } = usePortfolio();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const contactEl = document.getElementById('contact');
    const footerEl = document.querySelector('footer');
    const targets = [heroEl, contactEl, footerEl].filter((el): el is HTMLElement => Boolean(el));

    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target);
          } else {
            visibleSet.delete(entry.target);
          }
        });
        setHidden(visibleSet.size > 0 || window.scrollY < 120);
      },
      { threshold: 0.05 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    contactInfo.whatsapp || brand.whatsappFallback,
    brand.defaultWhatsAppMessage
  );

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 bg-paper border-t border-line px-4 py-2.5 slide-panel ${
        hidden ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <ButtonLink
          variant="primary"
          href="#contact"
          onClick={() => trackEvent('cta_click', { label: 'Sticky Bar - Discuss' })}
          className="px-3 text-xs sm:text-sm"
        >
          Discuss project
        </ButtonLink>
        <ButtonLink
          variant="whatsapp"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { label: 'Sticky Bar' })}
          className="px-3 text-xs sm:text-sm"
        >
          WhatsApp us
        </ButtonLink>
      </div>
    </div>
  );
}
