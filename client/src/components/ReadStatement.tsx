import React, { useEffect, useRef, useState, useMemo } from 'react';

interface ReadStatementProps {
  text: string;
  className?: string;
  scrollContainerSelector?: string;
}

export const ReadStatement: React.FC<ReadStatementProps> = ({
  text,
  className = '',
  scrollContainerSelector = '.page',
}) => {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const [opacities, setOpacities] = useState<number[]>(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return new Array(words.length).fill(reduce ? 1 : 0.2);
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) return;

    const scrollParent = el.closest(scrollContainerSelector) || window;
    let ticking = false;

    const calculateOpacities = () => {
      ticking = false;
      if (!el.offsetParent) return;

      const N = words.length;
      const W = 1; // Fill one word at a time, completing on the final word at p = 1
      let p: number;

      if (scrollParent instanceof HTMLElement) {
        const vh = scrollParent.clientHeight;
        const maxScroll = scrollParent.scrollHeight - vh;

        if (maxScroll <= 16 || scrollParent.scrollTop >= maxScroll - 16) {
          p = 1;
        } else {
          const startScroll = Math.min(
            Math.max(0, el.offsetTop - 0.85 * vh),
            Math.max(0, maxScroll - 120)
          );
          const endScroll = Math.max(startScroll + 1, maxScroll - 16);
          p = (scrollParent.scrollTop - startScroll) / (endScroll - startScroll);
        }
      } else {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const maxScroll = document.documentElement.scrollHeight - vh;

        if (maxScroll <= 16 || window.scrollY >= maxScroll - 16) {
          p = 1;
        } else {
          const docTop = rect.top + window.scrollY;
          const startScroll = Math.min(
            Math.max(0, docTop - 0.85 * vh),
            Math.max(0, maxScroll - 120)
          );
          const endScroll = Math.max(startScroll + 1, maxScroll - 16);
          p = (window.scrollY - startScroll) / (endScroll - startScroll);
        }
      }

      p = Math.max(0, Math.min(1, p));

      const newOpacities = new Array(N);
      for (let i = 0; i < N; i++) {
        const k = Math.max(0, Math.min(1, (p * (N - 1 + W) - i) / W));
        newOpacities[i] = parseFloat((0.2 + 0.8 * k).toFixed(3));
      }
      setOpacities(newOpacities);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(calculateOpacities);
      }
    };

    const frameId = requestAnimationFrame(calculateOpacities);

    scrollParent.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(onScroll);
      resizeObserver.observe(el);
      if (scrollParent instanceof HTMLElement && scrollParent.firstElementChild) {
        resizeObserver.observe(scrollParent.firstElementChild);
      }
    }

    return () => {
      cancelAnimationFrame(frameId);
      scrollParent.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      resizeObserver?.disconnect();
    };
  }, [words.length, scrollContainerSelector]);

  return (
    <p ref={containerRef} className={`read ${className}`}>
      {words.map((word, idx) => {
        const opacity = opacities[idx] ?? 0.2;
        const k = Math.max(0, Math.min(1, (opacity - 0.2) / 0.8));
        const blurPx = (1.5 * (1 - k)).toFixed(2);
        return (
          <React.Fragment key={`rw-${idx}`}>
            <span
              className="rw"
              style={{
                opacity,
                filter: k >= 0.99 ? 'none' : `blur(${blurPx}px)`,
              }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </p>
  );
};

export default ReadStatement;
