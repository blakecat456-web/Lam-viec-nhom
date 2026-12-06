import { ReactNode } from "react";

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Card({ title, children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}
    >
      {title && (
        <h3 className="mb-2 text-lg font-semibold text-slate-900">{title}</h3>
      )}
      <div className="text-slate-600">{children}</div>
    </div>
  );
}
