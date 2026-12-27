import { useEffect, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';
import { brand, budgetOptions } from '../content/siteContent';
import { buildWhatsAppUrl, formatDisplayPhone, formatTelHref } from '../utils/contact';
import { Section } from './ui/Section';
import { Field, fieldInputClasses } from './ui/Field';
import { Chip } from './ui/Chip';
import { Button } from './ui/Button';

interface ContactProps {
  prefillRequirement?: { text: string; nonce: number } | null;
}

interface FormErrors {
  name?: string;
  business?: string;
  requirement?: string;
}

export default function Contact({ prefillRequirement }: ContactProps) {
  const { contactInfo } = usePortfolio();
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [requirement, setRequirement] = useState('');
  const [budget, setBudget] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    if (prefillRequirement?.text) {
      setRequirement(prefillRequirement.text);
      setErrors((prev) => ({ ...prev, requirement: undefined }));
      setLastWhatsAppUrl(null);
    }
  }, [prefillRequirement]);

  const whatsappNumber = contactInfo.whatsapp || brand.whatsappFallback;
  const displayPhone = formatDisplayPhone(contactInfo.phone || brand.phoneDisplayFallback);
  const telHref = formatTelHref(contactInfo.phone || brand.whatsappFallback);
  const email = contactInfo.email?.trim() || brand.emailFallback;
  const directWhatsAppHref = buildWhatsAppUrl(whatsappNumber, brand.defaultWhatsAppMessage);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!business.trim()) {
      next.business = 'Please enter your shop or business name.';
    }
    if (requirement.trim().length < 5) {
      next.requirement = 'Please briefly describe what you need (at least 5 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanName = name.trim().slice(0, 80);
    const cleanBusiness = business.trim().slice(0, 100);
    const cleanRequirement = requirement.trim().slice(0, 1000);
    const message = [
      `Hi, we are ${cleanName} from ${cleanBusiness}.`,
      '',
      `Requirement: ${cleanRequirement}`,
      `Budget: ${budget || 'Not sure'}`,
    ].join('\n');

    const url = buildWhatsAppUrl(whatsappNumber, message);
    setSubmitting(true);
    setLastWhatsAppUrl(url);
    trackEvent('form_submit', { label: `Requirement Form - ${cleanBusiness}` });

    window.open(url, '_blank', 'noopener,noreferrer');

    window.setTimeout(() => {
      setSubmitting(false);
    }, 2000);
  };

  return (
    <Section
      id="contact"
      label="Contact"
      title="Tell us what your business needs."
      description="Fill in the short form below to open a pre-filled WhatsApp message, or reach us directly."
      className="pb-24 md:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-surface border border-line rounded-lg p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field id="contact-name" label="Your name" required error={errors.name}>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={80}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="e.g. Rohan Patil"
                className={fieldInputClasses}
              />
            </Field>

            <Field id="contact-business" label="Business name" required error={errors.business}>
              <input
                id="contact-business"
                name="business"
                type="text"
                autoComplete="organization"
                maxLength={100}
                value={business}
                onChange={(e) => {
                  setBusiness(e.target.value);
                  if (errors.business) setErrors((prev) => ({ ...prev, business: undefined }));
                }}
                aria-invalid={Boolean(errors.business)}
                aria-describedby={errors.business ? 'contact-business-error' : undefined}
                placeholder="e.g. Patil Print House"
                className={fieldInputClasses}
              />
            </Field>
          </div>

          <Field
            id="contact-requirement"
            label="What do you need?"
            required
            error={errors.requirement}
            hint="Briefly describe your shop, app or website workflow."
          >
            <textarea
              id="contact-requirement"
              name="requirement"
              rows={4}
              maxLength={1000}
              value={requirement}
              onChange={(e) => {
                setRequirement(e.target.value);
                if (errors.requirement) setErrors((prev) => ({ ...prev, requirement: undefined }));
              }}
              aria-invalid={Boolean(errors.requirement)}
              aria-describedby={
                errors.requirement ? 'contact-requirement-error' : 'contact-requirement-hint'
              }
              placeholder="Tell us about your website, app or software requirement."
              className={`${fieldInputClasses} resize-y min-h-[112px]`}
            />
          </Field>

          <div>
            <p className="text-sm font-medium text-ink mb-2.5">Estimated budget</p>
            <div role="group" aria-label="Estimated budget" className="flex flex-wrap gap-2">
              {budgetOptions.map((option) => (
                <Chip
                  key={option}
                  selected={budget === option}
                  onClick={() => setBudget(budget === option ? '' : option)}
                >
                  {option}
                </Chip>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
            <Button type="submit" variant="whatsapp" disabled={submitting} className="w-full sm:w-auto">
              <span>{submitting ? 'Opening WhatsApp...' : 'Send via WhatsApp'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>

          {lastWhatsAppUrl && (
            <div
              role="status"
              className="p-4 rounded-md border border-line bg-paper text-sm text-ink flex items-start gap-2.5"
            >
              <Check className="w-4 h-4 text-whatsapp shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-medium">WhatsApp message prepared.</p>
                <p className="text-xs text-grey">
                  If WhatsApp did not open automatically,{' '}
                  <a
                    href={lastWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cobalt underline font-medium"
                  >
                    open the pre-filled link here
                  </a>
                  .
                </p>
              </div>
            </div>
          )}
        </form>

        {/* Direct Contact Details */}
        <aside className="lg:col-span-5 bg-surface border border-line rounded-lg divide-y divide-line">
          <div className="p-6">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-grey mb-2">
              Direct contact
            </p>
            <h3 className="font-heading text-xl font-semibold text-ink">
              Prefer talking directly?
            </h3>
            <p className="mt-2 text-sm text-grey leading-relaxed">
              Reach us on WhatsApp, phone or email during working hours.
            </p>
          </div>

          <dl className="divide-y divide-line text-sm">
            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <dt className="font-mono text-xs uppercase tracking-[0.1em] text-grey">WhatsApp</dt>
              <dd>
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { label: 'Contact Section' })}
                  className="font-mono text-sm text-ink hover:text-cobalt underline-offset-4 hover:underline"
                >
                  {displayPhone}
                </a>
              </dd>
            </div>

            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <dt className="font-mono text-xs uppercase tracking-[0.1em] text-grey">Phone</dt>
              <dd>
                <a
                  href={telHref}
                  className="font-mono text-sm text-ink hover:text-cobalt underline-offset-4 hover:underline"
                >
                  {displayPhone}
                </a>
              </dd>
            </div>

            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <dt className="font-mono text-xs uppercase tracking-[0.1em] text-grey">Email</dt>
              <dd className="min-w-0">
                <a
                  href={`mailto:${email}`}
                  onClick={() => trackEvent('cta_click', { label: 'Email Link' })}
                  className="font-mono text-sm text-ink hover:text-cobalt underline-offset-4 hover:underline break-all"
                >
                  {email}
                </a>
              </dd>
            </div>

            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <dt className="font-mono text-xs uppercase tracking-[0.1em] text-grey">Instagram</dt>
              <dd>
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-ink hover:text-cobalt underline-offset-4 hover:underline"
                >
                  @{brand.instagramHandle}
                </a>
              </dd>
            </div>

            <div className="px-6 py-4 flex items-center justify-between gap-4">
              <dt className="font-mono text-xs uppercase tracking-[0.1em] text-grey">Hours</dt>
              <dd className="font-mono text-sm text-ink">{brand.hoursDisplay}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
