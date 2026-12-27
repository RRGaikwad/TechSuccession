import { usePortfolio } from '../context/PortfolioContext';
import { Section } from './ui/Section';

export default function Testimonials() {
  const { testimonials } = usePortfolio();
  const verifiedTestimonials = testimonials.filter((item) => item.verified === true);

  if (verifiedTestimonials.length === 0) {
    return null;
  }

  return (
    <Section
      id="testimonials"
      label="Client feedback"
      title="What business owners say."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {verifiedTestimonials.map((item) => (
          <blockquote
            key={item.id}
            className="bg-surface border border-line rounded-lg p-6 flex flex-col justify-between gap-6"
          >
            <p className="text-base text-ink leading-relaxed">
              "{item.content}"
            </p>
            <footer className="pt-4 border-t border-line flex items-center gap-3">
              <div
                aria-hidden="true"
                className="w-10 h-10 rounded-md bg-ink text-paper font-mono text-xs font-medium flex items-center justify-center shrink-0"
              >
                {item.avatar || item.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm font-semibold text-ink truncate">
                  {item.name}
                </p>
                {item.role && (
                  <p className="text-xs text-grey truncate">{item.role}</p>
                )}
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </Section>
  );
}
