import { useEffect, useRef, useState } from 'react';

interface FactualCounterProps {
  target: number;
  padZero?: boolean;
  durationMs?: number;
  className?: string;
}

/**
 * PureCounter-equivalent factual numeric counter.
 * Used strictly for verified project counts (e.g. 09 modules, 04 pillars).
 */
export function FactualCounter({
  target,
  padZero = true,
  durationMs = 800,
  className = '',
}: FactualCounterProps) {
  const [displayValue, setDisplayValue] = useState<number>(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setDisplayValue(target);
      hasAnimated.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) return;

        hasAnimated.current = true;
        observer.disconnect();

        const startTime = performance.now();
        let rafId = 0;

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / durationMs, 1);
          // Smooth ease-out curve
          const eased = 1 - Math.pow(1 - progress, 3);
          const next = Math.round(eased * target);
          setDisplayValue(next);
          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplayValue(target);
          }
        };

        setDisplayValue(0);
        rafId = window.requestAnimationFrame(step);

        return () => window.cancelAnimationFrame(rafId);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  const formatted = padZero
    ? String(displayValue).padStart(2, '0')
    : String(displayValue);

  return (
    <span ref={elRef} className={`tabular-nums ${className}`}>
      {formatted}
    </span>
  );
}
