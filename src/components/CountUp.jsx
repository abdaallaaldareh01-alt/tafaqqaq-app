import { useEffect, useRef, useState } from 'react';

// A number that counts up to its value when it scrolls into view, and glides to the new value when it changes
// (for example the report score after a save). Screen readers get the final value only.
//   <CountUp value={12} />
//   <CountUp value={4.5} decimals={1} format={(n) => `★ ${n}`} />
//   <CountUp value={75} decimals={2} format={formatPrice} />
// People who prefer reduced motion see the value at once.
export default function CountUp({ value, decimals = 0, duration = 900, format = String }) {
  const ref = useRef(null);
  const at = useRef(0);              // the number on screen right now
  const started = useRef(false);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!Number.isFinite(value)) return undefined;
    let frame = 0;
    let observer = null;

    const run = () => {
      const from = at.current;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const begin = performance.now();
      const tick = (now) => {
        const p = reduce ? 1 : Math.min(1, (now - begin) / duration);
        const eased = 1 - (1 - p) ** 3;                      // fast at first, gentle at the end
        at.current = from + (value - from) * eased;
        setShown(at.current);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (!started.current && typeof IntersectionObserver !== 'undefined') {
      // the first time: wait until the number is on screen
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        started.current = true;
        run();
      });
      observer.observe(ref.current);
    } else {
      started.current = true;
      run();
    }

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [value, duration]);

  if (!Number.isFinite(value)) return <span>{format(value)}</span>;
  const text = (n) => format(Number(n.toFixed(decimals)));
  return (
    <span ref={ref}>
      <span aria-hidden="true">{text(shown)}</span>
      <span className="tq-sr-only">{text(value)}</span>
    </span>
  );
}
