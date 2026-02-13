"use client";

import { useEffect, useRef } from "react";

const MaskCursor = () => {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) {
      return;
    }

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;
    const factor = 0.14;

    const update = () => {
      currentX = currentX + (targetX - currentX) * factor;
      currentY = currentY + (targetY - currentY) * factor;

      layer.style.setProperty("--mask-x", `${currentX}px`);
      layer.style.setProperty("--mask-y", `${currentY}px`);

      rafId = requestAnimationFrame(update);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    rafId = requestAnimationFrame(update);
    window.addEventListener("pointermove", handleMove);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="mask-cursor-layer" />
  );
};

export default MaskCursor;
