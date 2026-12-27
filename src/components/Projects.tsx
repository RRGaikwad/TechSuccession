import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Images } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackEvent } from '../firebase';
import { getSafeExternalUrl, getSafeImageUrl } from '../utils/url';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import GalleryModal from './GalleryModal';

interface ProjectsProps {
  onDiscussProject?: (projectTitle: string) => void;
}

interface GalleryState {
  title: string;
  images: string[];
  initialIndex: number;
}

export default function Projects({ onDiscussProject }: ProjectsProps) {
  const { projects } = usePortfolio();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [openGallery, setOpenGallery] = useState<GalleryState | null>(null);

  const getValidGallery = (projectId: string, primary?: string, list?: string[]): string[] => {
    const raw = Array.isArray(list) ? list : [];
    const combined = primary ? [primary, ...raw.filter((u) => u !== primary)] : raw;
    const valid: string[] = [];
    for (const item of combined) {
      const safe = getSafeImageUrl(item);
      if (safe && !brokenImages[`${projectId}:${safe}`] && !valid.includes(safe)) {
        valid.push(safe);
      }
    }
    return valid;
  };

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
    }
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || projects.length === 0) return;
    const children = Array.from(track.children) as HTMLElement[];
    const scrollLeft = track.scrollLeft;
    let closest = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  if (projects.length === 0) {
    return null;
  }

  return (
    <Section
      id="projects"
      label="Selected work"
      title="Software built for real counters, kitchens and classrooms."
      description="Each project starts with a specific operational bottleneck. Click any screenshot to inspect the full gallery."
    >
      {/* Mobile swipe controls */}
      {projects.length > 1 && (
        <div className="md:hidden flex items-center justify-between gap-3 mb-4">
          <span className="font-mono text-xs text-grey">
            Project {activeIndex + 1} of {projects.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-line bg-surface text-ink hover:border-ink disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-line bg-surface text-ink hover:border-ink disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile: horizontal snap track; Desktop: vertical editorial list */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="flex md:block overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 md:space-y-10 pb-2 md:pb-0 -mx-5 px-5 md:mx-0 md:px-0"
      >
        {projects.map((project, index) => {
          const demoUrl = getSafeExternalUrl(project.demoLink);
          const hasWorkingDemo = Boolean(demoUrl && demoUrl.startsWith('http'));
          const galleryImages = getValidGallery(project.id, project.image, project.images);
          const coverUrl = galleryImages[0] || null;
          const orderNum = String(index + 1).padStart(2, '0');

          return (
            <article
              key={project.id}
              className="w-[88vw] max-w-[440px] md:w-full md:max-w-none shrink-0 snap-start bg-surface border border-line rounded-lg overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Screenshot / Gallery Trigger — fits any aspect ratio smoothly */}
                <div className="lg:col-span-5 bg-paper border-b lg:border-b-0 lg:border-r border-line flex flex-col justify-center relative overflow-hidden">
                  {coverUrl ? (
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent('cta_click', { label: `Project Gallery - ${project.title}` });
                        setOpenGallery({
                          title: project.title,
                          images: galleryImages,
                          initialIndex: 0,
                        });
                      }}
                      aria-label={`Open ${project.title} gallery (${galleryImages.length} ${
                        galleryImages.length === 1 ? 'photo' : 'photos'
                      })`}
                      className="group relative w-full h-full min-h-[240px] sm:min-h-[280px] flex items-center justify-center p-3 sm:p-4 cursor-zoom-in focus-visible:outline-offset-[-2px]"
                    >
                      <img
                        src={coverUrl}
                        alt={`${project.title} screenshot`}
                        width={800}
                        height={520}
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [`${project.id}:${coverUrl}`]: true,
                          }))
                        }
                        className="max-w-full max-h-[340px] w-auto h-auto object-contain rounded border border-line bg-surface transition-transform duration-200 group-hover:scale-[1.015]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-ink/85 text-paper font-mono text-[11px]">
                        <Images className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {galleryImages.length === 1
                            ? 'View photo'
                            : `${galleryImages.length} photos`}
                        </span>
                      </span>
                    </button>
                  ) : (
                    <div className="p-8 min-h-[220px] flex flex-col items-center justify-center text-center">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-grey">
                        Screenshot pending
                      </p>
                      <p className="mt-2 font-heading text-base font-medium text-ink">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Case Study Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                      <span className="font-mono text-xs text-cobalt">{orderNum}</span>
                      {project.isDemo && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-grey px-2.5 py-0.5 border border-line rounded bg-paper">
                          Demo project
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading text-2xl font-semibold text-ink tracking-tight">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-grey leading-relaxed">
                      <span className="font-medium text-ink">Problem: </span>
                      {project.problem}
                    </p>

                    {project.features.length > 0 && (
                      <div className="mt-5">
                        <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-grey mb-2.5">
                          What we built
                        </h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                          {project.features.map((feature, fIdx) => (
                            <li
                              key={`${project.id}-f-${fIdx}`}
                              className="text-sm text-ink flex items-start gap-2"
                            >
                              <span className="text-cobalt font-mono text-xs mt-1" aria-hidden="true">
                                —
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.tech.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((item, tIdx) => (
                          <span
                            key={`${project.id}-t-${tIdx}`}
                            className="font-mono text-xs text-grey px-2.5 py-1 bg-paper border border-line rounded"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-line flex flex-wrap items-center gap-3">
                    <Button
                      variant="primary"
                      onClick={() => {
                        trackEvent('cta_click', { label: `Project Contact - ${project.title}` });
                        if (onDiscussProject) {
                          onDiscussProject(project.title);
                        } else {
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      <span>Discuss similar build</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Button>

                    {galleryImages.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          trackEvent('cta_click', { label: `Project Gallery - ${project.title}` });
                          setOpenGallery({
                            title: project.title,
                            images: galleryImages,
                            initialIndex: 0,
                          });
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-ink border border-line rounded-md hover:border-ink transition-colors duration-150 cursor-pointer"
                      >
                        <Images className="w-4 h-4 text-cobalt" aria-hidden="true" />
                        <span>View gallery ({galleryImages.length})</span>
                      </button>
                    )}

                    {hasWorkingDemo && (
                      <a
                        href={demoUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('cta_click', { label: `Project Demo - ${project.title}` })}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-ink border border-line rounded-md hover:border-ink transition-colors duration-150"
                      >
                        <ExternalLink className="w-4 h-4 text-cobalt" aria-hidden="true" />
                        <span>View demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {openGallery && (
        <GalleryModal
          title={openGallery.title}
          images={openGallery.images}
          initialIndex={openGallery.initialIndex}
          onClose={() => setOpenGallery(null)}
        />
      )}
    </Section>
  );
}
