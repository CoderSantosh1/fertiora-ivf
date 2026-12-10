"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], [data-count], .grow-bar";

function countUp(el: HTMLElement) {
  const node = el.firstChild;
  const full = node?.nodeValue ?? "";
  const match = full.match(/^([\d,]+)(.*)$/);
  if (!node || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const target = Number(match[1].replace(/,/g, ""));
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min((now - start) / 1600, 1);
    const value = Math.round(target * (1 - Math.pow(1 - t, 3)));
    node.nodeValue = t < 1 ? value.toLocaleString("en-US") + match[2] : full;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** One observer for the whole site: elements opt in with data attributes. */
export default function Animations() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.setAttribute("data-shown", "");
          if (el.hasAttribute("data-count")) countUp(el);
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el) || el.hasAttribute("data-shown")) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    // pages swap on client navigation, so watch for new nodes
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
