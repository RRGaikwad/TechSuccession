import { ArrowRight, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';

export default function Projects() {
  const { projects } = usePortfolio();

  const formatUrl = (url: string) => {
    if (!url) return null;
    if (url === '#') return '#contact';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `https://${url}`;
  };

  return (
    <section id="projects" className="py-20 md:py-28 relative bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full pill-badge text-brand text-sm font-semibold mb-4">
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-ink mb-4 tracking-tight">
            Real Solutions, <span className="text-brand">Real Results</span>
          </h2>
          <p className="text-ink-muted text-lg max-w-2xl mx-auto">
            See how we've helped businesses digitize their operations with custom software.
          </p>
        </div>

        <div className="space-y-10">
          {projects.map((project, index) => {
            const demoUrl = formatUrl(project.demoLink || '');
            const isExternalDemo = demoUrl ? demoUrl.startsWith('http') : false;

            return (
              <div
                key={project.id}
                className="card-surface rounded-3xl overflow-hidden group hover-lift"
              >
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className={`relative overflow-hidden min-h-[280px] lg:min-h-full bg-sand ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Content */}
                  <div className={`p-8 md:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className={`inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4 bg-gradient-to-r ${project.color} text-white shadow-sm`}>
                      Case Study
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-ink font-heading mb-3">
                      {project.title}
                    </h3>

                    <p className="text-ink-muted mb-6 leading-relaxed">
                      <span className="text-ink font-semibold">Problem: </span>
                      {project.problem}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-ink mb-3">Key Features</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {project.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm text-ink-muted">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-7">
                      <h4 className="text-sm font-bold text-ink mb-3">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span key={t} className="px-3 py-1 bg-sand border border-border-warm rounded-lg text-xs font-semibold text-ink-muted">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href="#contact"
                        onClick={() => trackEvent('cta_click', { label: `Project Contact - ${project.title}` })}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-hover text-white text-sm font-semibold rounded-xl shadow-sm shadow-brand/20 transition-all"
                      >
                        Book Similar App <ArrowRight className="w-4 h-4" />
                      </a>
                      {demoUrl && (
                        <a
                          href={demoUrl}
                          target={isExternalDemo ? '_blank' : undefined}
                          rel={isExternalDemo ? 'noopener noreferrer' : undefined}
                          onClick={() => trackEvent('cta_click', { label: `Project Demo - ${project.title}` })}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface border border-border-warm text-ink text-sm font-semibold rounded-xl hover:border-brand/40 hover:bg-sand/60 transition-all"
                        >
                          <ExternalLink className="w-4 h-4 text-brand" />
                          View Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
