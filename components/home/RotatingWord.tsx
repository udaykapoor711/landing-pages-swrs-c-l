"use client";

import { useEffect, useState } from "react";

type RotatingWordProps = {
  words: string[];
  interval?: number;
};

/**
 * Cycles through `words` in place. Every word sits in the same grid cell, so the
 * container is always as wide as the longest word and the headline never reflows.
 * Decorative only: the parent heading carries the full sentence for assistive tech.
 */
export default function RotatingWord({ words, interval = 2400 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, interval);

    return () => window.clearInterval(id);
  }, [words.length, interval]);

  const previous = (index - 1 + words.length) % words.length;

  return (
    <span className="rotator" aria-hidden="true">
      {words.map((word, i) => (
        <span
          className={`rotator__word${i === index ? " is-active" : ""}${i === previous ? " is-leaving" : ""}`}
          key={word}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
