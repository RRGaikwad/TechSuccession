import { Star, Quote } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Testimonials() {
  const { testimonials } = usePortfolio();

  return (
    <section className="py-20 md:py-28 relative bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full pill-badge text-brand text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ink mb-4 tracking-tight">
            What Our <span className="text-brand">Clients Say</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-2xl mx-auto">
            Real feedback from business owners who trusted us with their digital transformation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id || testimonial.name} className="card-surface rounded-2xl p-6 md:p-8 hover-lift flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-warm fill-amber-warm" />
                  ))}
                </div>

                <div className="relative mb-6">
                  <Quote className="absolute -top-1 -left-1 w-7 h-7 text-brand/20" />
                  <p className="text-ink-muted leading-relaxed pl-7 italic">
                    "{testimonial.content}"
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border-warm">
                <div className="w-12 h-12 rounded-full bg-brand flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-ink">{testimonial.name}</div>
                  <div className="text-sm text-ink-subtle">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
