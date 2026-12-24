"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  as?: "div" | "article";
  id?: string;
  className?: string;
  children: ReactNode;
}

export function ScrollReveal({
  as = "div",
  id,
  className = "",
  children,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      return;
    }

    document.documentElement.classList.add("motion-ready");

    if (el.getBoundingClientRect().top <= window.innerHeight) {
      return;
    }

    el.classList.add("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("pending");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.075 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      el.classList.remove("pending");
    };
  }, []);

  const combinedClassName = className ? `${className} reveal` : "reveal";

  if (as === "article") {
    return (
      <article ref={ref} id={id} className={combinedClassName}>
        {children}
      </article>
    );
  }

  return (
    <div ref={ref} id={id} className={combinedClassName}>
      {children}
    </div>
  );
}
