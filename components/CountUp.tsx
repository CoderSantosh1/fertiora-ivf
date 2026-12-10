"use client";

import { useEffect, useRef, useState } from "react";

/** Shows "12,000+" style values and counts up to them when scrolled into view. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^([\d,]+)(.*)$/);
    if (!el || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(match[1].replace(/,/g, ""));
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1600, 1);
        const n = Math.round(target * (1 - Math.pow(1 - t, 3)));
        setShown(t < 1 ? n.toLocaleString("en-US") + match[2] : value);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{shown}</span>;
}
