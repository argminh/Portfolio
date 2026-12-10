import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`
        rounded-2xl p-6 md:p-7
        bg-surface
        border border-line
        ${hover ? "transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_40px_-24px_rgb(var(--c-accent)/0.45)]" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
