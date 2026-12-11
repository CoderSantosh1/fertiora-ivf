"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal], .grow-bar, .grow-line";

const frames: Record<string, Keyframe[]> = {
  up: [{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "none" }],
  left: [{ opacity: 0, transform: "translateX(-48px)" }, { opacity: 1, transform: "none" }],
  right: [{ opacity: 0, transform: "translateX(48px)" }, { opacity: 1, transform: "none" }],
  zoom: [{ opacity: 0, transform: "scale(0.9)" }, { opacity: 1, transform: "none" }],
  arch: [{ opacity: 0, clipPath: "inset(100% 0 0 0)" }, { opacity: 1, clipPath: "inset(0 0 0 0)" }],
  blur: [{ opacity: 0, transform: "translateY(28px)", filter: "blur(10px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }],
  wipe: [{ opacity: 0, clipPath: "inset(0 100% 0 0 round 28px)" }, { opacity: 1, clipPath: "inset(0 0% 0 0 round 28px)" }],
  pop: [{ opacity: 0, transform: "scale(0.4)" }, { opacity: 1, transform: "scale(1.08)", offset: 0.7 }, { opacity: 1, transform: "none" }],
  bar: [{ scale: "0 1" }, { scale: "1 1" }],
  line: [{ scale: "1 0" }, { scale: "1 1" }],
};

/**
 * One observer for the whole site: elements opt in with data attributes.
 * It animates with the Web Animations API and never edits the DOM, because this
 * can run before a streamed part of the page has hydrated.
 */
export default function Animations() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const type = el.classList.contains("grow-bar") ? "bar" : el.classList.contains("grow-line") ? "line" : el.dataset.reveal || "up";
          el.animate(frames[type] ?? frames.up, {
            duration: type === "bar" || type === "line" ? 1400 : type === "arch" || type === "wipe" ? 1100 : 800,
            delay: parseFloat(el.style.getPropertyValue("--d")) || 0,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "both",
          });
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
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
