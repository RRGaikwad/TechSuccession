import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';
import { brand, navLinks } from '../content/siteContent';
import { buildWhatsAppUrl } from '../utils/contact';
import { ButtonLink } from './ui/Button';

export default function Navbar() {
  const { contactInfo } = usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    contactInfo.whatsapp || brand.whatsappFallback,
    brand.defaultWhatsAppMessage
  );

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-paper border-b border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="inline-flex items-center gap-2.5 min-h-[44px] text-ink font-heading font-semibold text-lg tracking-tight shrink-0"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="6" fill="#0B1020" />
            <path d="M8 10h16v3h-6.5v11h-3V13H8v-3z" fill="#F6F6F2" />
            <rect x="20" y="20" width="4" height="4" fill="#2451FF" />
          </svg>
          <span>{brand.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink hover:text-cobalt transition-colors duration-150 py-2"
            >
              {link.label}
            </a>
          ))}
          <ButtonLink
            variant="whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { label: 'Header' })}
          >
            WhatsApp us
          </ButtonLink>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-drawer"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-line bg-surface text-ink hover:border-ink transition-colors duration-150 cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={`md:hidden fixed inset-0 z-40 bg-ink/40 transition-opacity duration-200 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-in drawer */}
      <div
        id="mobile-menu-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`md:hidden fixed top-0 right-0 bottom-0 z-50 w-[min(82vw,320px)] bg-paper border-l border-line flex flex-col p-5 slide-panel ${
          menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-line">
          <span className="font-heading font-semibold text-base text-ink">{brand.name}</span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-line bg-surface text-ink cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-col py-4 flex-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center min-h-[48px] px-1 text-base font-medium text-ink border-b border-line hover:text-cobalt transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="pt-4 border-t border-line space-y-3">
          <ButtonLink
            variant="whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent('whatsapp_click', { label: 'Mobile Menu' });
              setMenuOpen(false);
            }}
            className="w-full"
          >
            WhatsApp us
          </ButtonLink>
          <p className="font-mono text-xs text-grey text-center">
            {brand.hoursDisplay}
          </p>
        </div>
      </div>
    </header>
  );
}
