import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function useVendoraGallery(photoCount) {
  const galleryRef = useRef(null);
  const photoRefs = useRef([]);
  const reducedMotion = useReducedMotion();
  const [transforms, setTransforms] = useState(() => Array(photoCount).fill(null));

  useEffect(() => {
    const gallery = galleryRef.current;
    const photos = photoRefs.current.slice(0, photoCount);
    const desktopGallery = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    let frame = 0;
    let layout;

    const measureLayout = () => {
      const galleryBounds = gallery.getBoundingClientRect();
      layout = {
        centerX: galleryBounds.left + galleryBounds.width / 2,
        centerY: galleryBounds.top + window.scrollY + galleryBounds.height / 2,
        photos: photos.map((photo) => {
          const bounds = photo.getBoundingClientRect();
          return { centerX: bounds.left + bounds.width / 2, centerY: bounds.top + window.scrollY + bounds.height / 2 };
        }),
      };
    };

    const update = () => {
      frame = 0;
      if (!gallery || reducedMotion || !desktopGallery.matches || photos.length !== photoCount) {
        setTransforms(Array(photoCount).fill(null));
        return;
      }
      if (!layout) measureLayout();

      const bounds = gallery.getBoundingClientRect();
      const start = window.innerHeight * 0.92;
      const finish = window.innerHeight * 0.43;
      const progress = Math.max(0, Math.min(1, (start - bounds.top) / (start - finish)));
      const angles = [-8, 3, 7];
      const order = [2, 3, 1];
      setTransforms(layout.photos.map((photo, index) => {
        const open = progress;
        const moveX = layout.centerX - photo.centerX;
        const moveY = layout.centerY - photo.centerY;
        return {
          zIndex: order[index],
          transform: `translate3d(${(moveX * (1 - open)).toFixed(1)}px, ${(moveY * (1 - open)).toFixed(1)}px, 0) perspective(900px) rotateY(${(angles[index] * (1 - open)).toFixed(2)}deg) rotateX(${(3 * (1 - open)).toFixed(2)}deg) scale(${(0.84 + open * 0.16).toFixed(3)})`,
        };
      }));
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const handleResize = () => { layout = null; requestUpdate(); };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    desktopGallery.addEventListener("change", handleResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", handleResize);
      desktopGallery.removeEventListener("change", handleResize);
    };
  }, [photoCount, reducedMotion]);

  const binders = useRef([]);
  const bindPhoto = useCallback((index) => {
    if (!binders.current[index]) binders.current[index] = (element) => { photoRefs.current[index] = element; };
    return binders.current[index];
  }, []);

  return { galleryRef, bindPhoto, transforms };
}
