"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

function ProjectPreviewCarousel({ images, interval = 6000 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [timerReset, setTimerReset] = useState(0);

  useEffect(() => {
    // Hovering pauses the interval; leaving the image starts a fresh interval.
    if (images.length < 2 || isPaused) {
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval, isPaused, activeIndex, timerReset]);

  if (!images.length) {
    return null;
  }

  return (
    <div
      className="relative overflow-hidden rounded-xl bg-neutral-100 shadow-sm"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-48 w-full">
        {images.map((image, index) => (
          <Image
            key={`${image.src}-${index}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out will-change-[opacity] ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
            src={image.src}
            alt={image.alt}
            fill
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 576px, 100vw"
          />
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-black/35 to-transparent px-3 pb-3 pt-8">
        {images.map((image, index) => (
          <button
            key={`${image.src}-dot-${index}`}
            type="button"
            aria-label={`Show preview ${index + 1}`}
            aria-pressed={index === activeIndex}
            // Dot navigation changes the slide and restarts the full interval.
            onClick={() => {
              setActiveIndex(index);
              setTimerReset((currentReset) => currentReset + 1);
            }}
            className={`size-2.5 rounded-full border border-white transition-colors ${
              index === activeIndex ? "bg-red-500" : "bg-transparent"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default ProjectPreviewCarousel;