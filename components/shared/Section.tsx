import { ReactNode } from "react";

interface SectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ title, children, className = "" }: SectionProps) {
  return (
    <section className={`mx-auto w-full max-w-6xl px-4 py-12 ${className}`}>
      {title && (
        <h2 className="mb-6 text-2xl font-bold text-slate-900">{title}</h2>
      )}
      {children}
    </section>
  );
}
