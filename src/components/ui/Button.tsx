import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
}

export default function Button({ variant = "primary", children, className = "", ...props }: ButtonProps) {
  const baseStyles =
    "inline-flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 hover:-translate-y-0.5";

  const variants = {
    primary: "bg-accent text-accent-contrast hover:bg-accent-strong shadow-[0_10px_30px_-12px_rgb(var(--c-accent)/0.7)]",
    secondary: "text-ink hover:text-accent underline-offset-4 hover:underline px-2",
    outline: "border border-ink/25 text-ink hover:border-accent hover:text-accent",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
