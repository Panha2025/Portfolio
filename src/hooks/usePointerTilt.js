import { useCallback, useRef, useState } from "react";

export function usePointerTilt(maxTilt = 4) {
  const elementRef = useRef(null);
  const pointerFrame = useRef(0);
  const [style, setStyle] = useState({});

  const onPointerMove = useCallback((event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => setStyle({
      "--tilt-x": `${((0.5 - y) * maxTilt * 2).toFixed(2)}deg`,
      "--tilt-y": `${((x - 0.5) * maxTilt * 2).toFixed(2)}deg`,
      "--pointer-x": `${(x * 100).toFixed(1)}%`,
      "--pointer-y": `${(y * 100).toFixed(1)}%`,
    }));
  }, [maxTilt]);

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(pointerFrame.current);
    setStyle({ "--tilt-x": "0deg", "--tilt-y": "0deg", "--pointer-x": "50%", "--pointer-y": "50%" });
  }, []);

  return { ref: elementRef, style, onPointerMove, onPointerLeave };
}
