"use client";

import { useEffect } from "react";

export default function Background() {
  useEffect(() => {
    const updateSpotlight = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--y", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", updateSpotlight);
    return () => window.removeEventListener("pointermove", updateSpotlight);
  }, []);

  return (
    <div className="background" aria-hidden="true">
      <div className="dots" />
      <div className="spot" />
    </div>
  );
}
