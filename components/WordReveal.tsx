"use client";

import { useEffect, useRef, useState } from "react";

interface WordRevealProps {
  text: string;
  highlightWord?: string;
  as?: "h1" | "h2";
  className?: string;
  delayStep?: number;
}

export default function WordReveal({
  text,
  highlightWord,
  as = "h1",
  className = "",
  delayStep = 95,
}: WordRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);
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

  const words = text.split(" ");

  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => {
        const isHighlight =
          highlightWord &&
          word.toLowerCase().replace(/[^a-z]/g, "") ===
            highlightWord.toLowerCase();

        return (
          <span
            key={i}
            style={{ transitionDelay: `${i * delayStep}ms` }}
            className={`inline-block mr-[0.26em] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              visible
                ? "opacity-100 translate-y-0 blur-0"
                : "opacity-0 translate-y-5 blur-[4px]"
            } ${isHighlight ? "gold-gradient-text italic font-normal" : ""}`}
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}
