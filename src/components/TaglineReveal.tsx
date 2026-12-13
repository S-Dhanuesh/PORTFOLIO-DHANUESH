import { useEffect, useRef, useState } from "react";

interface TaglineRevealProps {
  text: string;
}

export function TaglineReveal({ text }: TaglineRevealProps) {
  const words = text.split(" ");
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setActiveCount(words.length);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          let current = 0;
          timer = window.setInterval(() => {
            current += 1;
            setActiveCount(current);
            if (current >= words.length && timer) {
              window.clearInterval(timer);
            }
          }, 85);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, [words.length]);

  return (
    <section aria-label="Core engineering philosophy">
      <div className="container">
        <p ref={containerRef} className="tagline-reveal">
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className={`tagline-word ${idx < activeCount ? "is-active" : ""}`}
            >
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
