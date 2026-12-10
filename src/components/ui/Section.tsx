import React from "react";

interface SectionProps {
  id?: string;
  number?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ id, number, title, subtitle, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-24 md:py-28 px-4 md:px-8 ${className}`}>
      <div className="max-w-6xl mx-auto">
        {title && (
          <div className="mb-14 md:mb-16">
            <div className="flex items-center gap-4 mb-5">
              {number && <span className="eyebrow">{number}</span>}
              <span className="h-px flex-1 max-w-[6rem] bg-accent/40" aria-hidden="true" />
            </div>
            <h2 className="text-4xl md:text-6xl font-semibold mb-4 text-ink">{title}</h2>
            {subtitle && <p className="text-lg md:text-xl text-muted max-w-2xl">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
