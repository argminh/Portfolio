import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = "" }: GlassCardProps) {
  return (
    <div
      className={`
        rounded-2xl p-7
        bg-surface/80 border border-line
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </div>
  );
}
