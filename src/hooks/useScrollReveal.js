import { useEffect, useRef, useState } from "react";

export function useScrollReveal(revealType, delay = 0) {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(() =>
    typeof window === "undefined"
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || !("IntersectionObserver" in window),
  );

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    element.dataset.reveal = revealType;
    element.style.setProperty("--reveal-delay", `${delay}ms`);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.unobserve(entry.target);
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, revealType]);

  return { ref: elementRef, visible };
}
