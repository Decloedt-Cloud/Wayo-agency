"use client";

import { useEffect } from "react";

const nativeScroll =
  typeof CSS !== "undefined" &&
  CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");

export function NavScroll() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (nativeScroll && motion) return;
    const header = document.querySelector(".site-header");
    if (!header) return;
    const mark = () => header.toggleAttribute("data-scrolled", window.scrollY > 24);
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, []);
  return null;
}
