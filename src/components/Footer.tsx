import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';
import { brand, footerLinks } from '../content/siteContent';
import { buildWhatsAppUrl, formatDisplayPhone, formatTelHref } from '../utils/contact';

export default function Footer() {
  const { contactInfo } = usePortfolio();

  const email = contactInfo.email?.trim() || brand.emailFallback;
  const phoneDisplay = formatDisplayPhone(contactInfo.phone || brand.phoneDisplayFallback);
  const telHref = formatTelHref(contactInfo.phone || brand.whatsappFallback);
  const whatsappHref = buildWhatsAppUrl(
    contactInfo.whatsapp || brand.whatsappFallback,
    brand.defaultWhatsAppMessage
  );

  return (
    <footer className="bg-ink text-paper border-t border-ink">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <a href="#" className="inline-flex items-center gap-2.5 font-heading font-semibold text-lg text-paper">
              <svg
                width="24"
                height="24"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect width="32" height="32" rx="6" fill="#F6F6F2" />
                <path d="M8 10h16v3h-6.5v11h-3V13H8v-3z" fill="#0B1020" />
                <rect x="20" y="20" width="4" height="4" fill="#2451FF" />
              </svg>
              <span>{brand.name}</span>
            </a>
            <p className="mt-3 text-sm text-paper/75 max-w-sm leading-relaxed">
              Websites, progressive web apps, Android apps, AI automation and custom software for local businesses in India.
            </p>
            <p className="mt-3 font-mono text-xs text-paper/65">
              Hours: {brand.hoursDisplay}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-paper/65 mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[32px] text-sm text-paper/85 hover:text-paper underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-paper/65 mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { label: 'Footer' })}
                  className="inline-flex items-center min-h-[32px] text-paper/85 hover:text-paper underline-offset-4 hover:underline"
                >
                  WhatsApp: {phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center min-h-[32px] text-paper/85 hover:text-paper underline-offset-4 hover:underline"
                >
                  Call: {phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  onClick={() => trackEvent('cta_click', { label: 'Footer Email' })}
                  className="inline-flex items-center min-h-[32px] text-paper/85 hover:text-paper underline-offset-4 hover:underline"
                >
                  {email}
                </a>
              </li>
              <li>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[32px] text-paper/85 hover:text-paper underline-offset-4 hover:underline"
                >
                  Instagram: @{brand.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-paper/65">
          <p>© {new Date().getFullYear()} {brand.name}.</p>
          <a
            href="#"
            className="inline-flex items-center min-h-[32px] text-paper/80 hover:text-paper underline-offset-4 hover:underline w-fit"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
