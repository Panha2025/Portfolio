import { useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useTheme() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const reducedMotion = useReducedMotion();

  const toggleTheme = (button) => {
    const updateTheme = () => setIsDark((current) => {
      const next = !current;
      document.documentElement.classList.toggle("dark", next);
      return next;
    });

    if (reducedMotion || typeof document.startViewTransition !== "function") {
      updateTheme();
      return;
    }

    const bounds = button.getBoundingClientRect();
    const originX = bounds.left + bounds.width / 2;
    const originY = bounds.top + bounds.height / 2;
    const radius = Math.max(
      Math.hypot(originX, originY),
      Math.hypot(window.innerWidth - originX, originY),
      Math.hypot(originX, window.innerHeight - originY),
      Math.hypot(window.innerWidth - originX, window.innerHeight - originY),
    );

    document.documentElement.style.setProperty("--theme-x", `${originX}px`);
    document.documentElement.style.setProperty("--theme-y", `${originY}px`);
    document.documentElement.style.setProperty("--theme-radius", `${radius}px`);
    document.startViewTransition(updateTheme);
  };

  return { isDark, toggleTheme };
}
