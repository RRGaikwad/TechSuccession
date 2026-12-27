import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Section } from './ui/Section';

export default function FAQ() {
  const { faqs } = usePortfolio();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  if (faqs.length === 0) {
    return null;
  }

  return (
    <Section
      id="faq"
      label="FAQ"
      title="Common questions."
      description="Straight answers about timelines, hosting, payments and support."
    >
      <div className="bg-surface border border-line rounded-lg divide-y divide-line max-w-3xl">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const buttonId = `${baseId}-btn-${index}`;
          const panelId = `${baseId}-panel-${index}`;

          return (
            <div key={faq.id || index}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-paper/60 transition-colors duration-150 cursor-pointer"
                >
                  <span className="font-heading text-base font-semibold text-ink">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-grey shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-ink' : ''
                    }`}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="px-5 sm:px-6 pb-5 pt-1"
              >
                <p className="text-sm sm:text-base text-grey leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
