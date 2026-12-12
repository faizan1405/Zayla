"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  variant?: "text" | "section" | "photo";
  delay?: number;
  className?: string;
}

export default function Reveal({
  children,
  variant = "section",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const base =
    "transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform";

  const hidden =
    variant === "text"
      ? "opacity-0 translate-y-6 blur-[4px]"
      : variant === "photo"
      ? "opacity-0 scale-[0.94] blur-[6px]"
      : "opacity-0 translate-y-10";

  const shown =
    variant === "photo"
      ? "opacity-100 scale-100 blur-0"
      : "opacity-100 translate-y-0 blur-0";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${base} ${visible ? shown : hidden} ${className}`}
    >
      {children}
    </div>
  );
}
