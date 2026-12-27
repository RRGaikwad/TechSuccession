import { ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';
import { mergedServiceFallbacks } from '../content/siteContent';
import { Section } from './ui/Section';

interface ServicesPricingProps {
  onSelectService?: (serviceName: string, price: string) => void;
}

interface MergedOffering {
  id: string;
  name: string;
  price: string;
  period?: string;
  description?: string;
  includes: string[];
  popular?: boolean;
}

const normalizeKey = (value: string) =>
  value
    .toLowerCase()
    .replace(/applications?|apps?|software|system|business|apk/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export default function ServicesPricing({ onSelectService }: ServicesPricingProps) {
  const { services, pricingPlans } = usePortfolio();

  const matchedPlanIds = new Set<string>();

  // Merge Admin-managed services with Admin-managed pricing plans so edits in either reflect here
  const offerings: MergedOffering[] = services.map((service) => {
    const sKey = normalizeKey(service.title);
    const matchedPlan = pricingPlans.find((plan) => {
      const pKey = normalizeKey(plan.name);
      return pKey === sKey || sKey.includes(pKey) || pKey.includes(sKey);
    });

    if (matchedPlan) {
      matchedPlanIds.add(matchedPlan.id);
    }

    const includes =
      matchedPlan && matchedPlan.features.length > 0
        ? matchedPlan.features
        : service.features;

    return {
      id: service.id,
      name: service.title,
      price: matchedPlan?.price || service.price,
      period: matchedPlan?.period,
      description: matchedPlan?.description || service.description,
      includes,
      popular: matchedPlan?.popular,
    };
  });

  // Append any extra pricing plans added in Admin that did not match an existing service
  pricingPlans.forEach((plan) => {
    if (!matchedPlanIds.has(plan.id)) {
      offerings.push({
        id: `plan-${plan.id}`,
        name: plan.name,
        price: plan.price,
        period: plan.period,
        description: plan.description,
        includes: plan.features,
        popular: plan.popular,
      });
    }
  });

  const displayList: MergedOffering[] =
    offerings.length > 0
      ? offerings
      : mergedServiceFallbacks.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          includes: item.includes.split(',').map((s) => s.trim()),
        }));

  return (
    <Section
      id="services"
      label="Services and pricing"
      title="Clear scope and honest starting prices."
      description="Pick a starting package or ask for a custom quote. Selecting any row pre-fills your enquiry below."
    >
      {/* Anchor target for #pricing navigation links */}
      <div id="pricing" className="-mt-6 pt-6" aria-hidden="true" />

      <div className="bg-surface border border-line rounded-lg overflow-hidden">
        {/* Desktop table header */}
        <div className="hidden md:grid md:grid-cols-12 gap-6 px-6 py-3.5 border-b border-line bg-paper font-mono text-xs uppercase tracking-[0.12em] text-grey">
          <div className="col-span-3">Service</div>
          <div className="col-span-2">Starting price</div>
          <div className="col-span-5">Includes</div>
          <div className="col-span-2 text-right">Action</div>
        </div>

        <ul className="divide-y divide-line">
          {displayList.map((item) => (
            <li
              key={item.id}
              className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
            >
              <div className="md:col-span-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {item.name}
                  </h3>
                  {item.popular && (
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-cobalt border border-cobalt/30 bg-cobalt/5 px-2 py-0.5 rounded">
                      Most asked
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="mt-1 text-sm text-grey leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <p className="font-mono text-lg sm:text-xl font-medium text-ink tabular-nums">
                  {item.price}
                </p>
                {item.period && (
                  <p className="font-mono text-xs text-grey mt-0.5">{item.period}</p>
                )}
              </div>

              <div className="md:col-span-5">
                <p className="text-sm text-grey leading-relaxed">
                  {item.includes.join(', ')}
                </p>
              </div>

              <div className="md:col-span-2 md:flex md:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('cta_click', { label: `Service - ${item.name}` });
                    if (onSelectService) {
                      onSelectService(item.name, item.price);
                    } else {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-ink border border-line rounded-md bg-paper hover:border-ink hover:text-cobalt transition-colors duration-150 cursor-pointer w-full md:w-auto"
                >
                  <span>Select</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
