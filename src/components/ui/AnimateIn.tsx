"use client";

import { useInView } from "@/hooks/useInView";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  fade?: boolean;
};

export default function AnimateIn({ children, className = "", delay = 0, fade = false }: Props) {
  const { ref, inView } = useInView();

  const base = fade ? "reveal-fade" : "reveal";
  const delayClass = delay > 0 ? `delay-${delay}` : "";

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${base} ${delayClass} ${inView ? "animate" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
