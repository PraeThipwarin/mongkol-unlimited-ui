"use client";

import { useEffect, useRef } from "react";

type TaglineRevealProps = {
  lines: string[];
};

export function TaglineReveal({ lines }: TaglineRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const wordNodes = Array.from(
      container.querySelectorAll<HTMLSpanElement>("[data-word-index]"),
    );

    const observers = wordNodes.map((node) => {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.dataset.active = "true";
              observer.disconnect();
            }
          }
        },
        { rootMargin: "-30% 0px -45% 0px", threshold: 0 },
      );
      observer.observe(node);
      return observer;
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  let wordIndex = 0;

  return (
    <p
      ref={containerRef}
      className="heading-3 max-w-[680px] text-balance"
    >
      {lines.map((line, lineIndex) => {
        const parts = line.split(" ");
        const isLastLine = lineIndex === lines.length - 1;

        return (
          <span key={line} className="block">
            {parts.map((word, index) => {
              const current = wordIndex;
              wordIndex += 1;

              return (
                <span key={`${word}-${current}`}>
                  <span className="tagline-word" data-word-index={current}>
                    {word}
                  </span>
                  {index === parts.length - 1 ? null : " "}
                </span>
              );
            })}
            {isLastLine ? null : <br className="hidden sm:block" />}
            {isLastLine ? null : <span className="sm:hidden"> </span>}
          </span>
        );
      })}
    </p>
  );
}
