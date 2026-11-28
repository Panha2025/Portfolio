import { useCallback } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function Reveal({ as: Tag = "div", type = "content", delay = 0, className = "", children, elementRef, ...props }) {
  const { ref, visible } = useScrollReveal(type, delay);
  const classes = [className, visible && "is-visible"].filter(Boolean).join(" ");
  const setRef = useCallback((element) => {
    ref.current = element;
    elementRef?.(element);
  }, [elementRef, ref]);

  return <Tag ref={setRef} data-reveal={type} className={classes} {...props}>{children}</Tag>;
}
