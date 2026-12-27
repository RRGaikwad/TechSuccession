import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { industriesList } from '../content/siteContent';
import { trackEvent } from '../firebase';
import { Section } from './ui/Section';
import { Chip } from './ui/Chip';
import { Button } from './ui/Button';

interface IndustriesProps {
  onSelectIndustry?: (industryName: string, prefillText: string) => void;
}

export default function Industries({ onSelectIndustry }: IndustriesProps) {
  const [selectedId, setSelectedId] = useState(industriesList[0].id);
  const activeIndustry =
    industriesList.find((item) => item.id === selectedId) || industriesList[0];

  return (
    <Section
      id="industries"
      label="Industries"
      title="Select your business type to see how we help."
      description="Choose an industry to see the workflow bottleneck we solve and pre-fill your enquiry."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          role="group"
          aria-label="Choose an industry"
          className="lg:col-span-7 flex flex-wrap gap-2.5"
        >
          {industriesList.map((industry) => (
            <Chip
              key={industry.id}
              selected={industry.id === activeIndustry.id}
              onClick={() => setSelectedId(industry.id)}
            >
              {industry.name}
            </Chip>
          ))}
        </div>

        <div
          aria-live="polite"
          className="lg:col-span-5 bg-surface border border-line rounded-lg p-6"
        >
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-cobalt">
            {activeIndustry.name}
          </p>
          <h3 className="mt-2 font-heading text-xl font-semibold text-ink">
            {activeIndustry.solution}
          </h3>
          <p className="mt-3 text-sm text-grey leading-relaxed">
            <span className="font-medium text-ink">Problem solved: </span>
            {activeIndustry.problem}
          </p>

          <div className="mt-6 pt-4 border-t border-line">
            <Button
              variant="primary"
              onClick={() => {
                trackEvent('cta_click', { label: `Industry - ${activeIndustry.name}` });
                if (onSelectIndustry) {
                  onSelectIndustry(activeIndustry.name, activeIndustry.prefill);
                } else {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <span>Discuss for {activeIndustry.name}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
