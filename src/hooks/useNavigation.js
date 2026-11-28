import { useEffect, useLayoutEffect, useRef, useState } from "react";

export function useNavigation(sections) {
  const listRef = useRef(null);
  const [activeSection, setActiveSection] = useState("home");
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 0, transform: "translateX(0)", top: 0 });

  useEffect(() => {
    const targets = sections
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const list = listRef.current;
      const activeLink = list?.querySelector(`[href="#${activeSection}"]`);
      const text = activeLink?.querySelector("span");
      if (!list || !activeLink || !text || window.innerWidth < 768) {
        setIndicatorStyle((current) => ({ ...current, opacity: 0 }));
        return;
      }

      const listBounds = list.getBoundingClientRect();
      const textBounds = text.getBoundingClientRect();
      setIndicatorStyle({
        width: textBounds.width,
        top: textBounds.bottom - listBounds.top + 4,
        transform: `translateX(${textBounds.left - listBounds.left}px)`,
        opacity: 1,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection]);

  return { activeSection, indicatorStyle, listRef };
}
