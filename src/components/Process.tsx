import { processSteps } from '../content/siteContent';
import { Section } from './ui/Section';

export default function Process() {
  return (
    <Section
      id="process"
      label="Process"
      title="Five steps from first call to launch."
      description="You see progress at each milestone, test on your own phone and know what comes next."
    >
      <ol className="relative border-l border-line ml-3 sm:ml-4 space-y-8">
        {processSteps.map((step) => (
          <li key={step.step} className="pl-7 sm:pl-9 relative">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cobalt ring-4 ring-paper"
            />
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
              <span className="font-mono text-xs text-cobalt shrink-0">
                {step.step}
              </span>
              <div>
                <h3 className="font-heading text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-grey leading-relaxed max-w-2xl">
                  {step.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
