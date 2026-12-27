import React, { useEffect, useRef, useState } from 'react';

interface SectionProps {
  id?: string;
  label?: string;
  title?: string;
  description?: string;
  borderTop?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function Section({
  id,
  label,
  title,
  description,
  borderTop = true,
  className = '',
  children,
}: SectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`py-16 md:py-24 reveal-section ${
        visible ? 'reveal-visible' : 'reveal-hidden'
      } ${borderTop ? 'border-t border-line' : ''} ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {(label || title || description) && (
          <div className="max-w-2xl mb-10 md:mb-14">
            {label && (
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-grey mb-3">
                {label}
              </p>
            )}
            {title && (
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-[1.12]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base text-grey leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
