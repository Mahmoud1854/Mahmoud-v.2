"use client";

import { useEffect } from "react";

export default function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll(".reveal-init");
    if (!items.length) return;

    function getStaggerDelay(el) {
      const siblings = [...(el.parentElement?.children || [])].filter((c) =>
        c.classList.contains("reveal-init")
      );
      const idx = siblings.indexOf(el);
      return idx > 0 ? idx * 0.11 : 0;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.style.transitionDelay = `${getStaggerDelay(el)}s`;
          el.classList.add("revealed");
          observer.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach((el) => observer.observe(el));

    return () => {
      items.forEach((el) => observer.unobserve(el));
    };
  }, []);
}
