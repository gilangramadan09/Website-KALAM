import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-3xl border border-primary-100 bg-white p-6 shadow-[0_2px_16px_rgba(25,67,80,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(25,67,80,0.12)] ${className}`}
    >
      {children}
    </div>
  );
}
