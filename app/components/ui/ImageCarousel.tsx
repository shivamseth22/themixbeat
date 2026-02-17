"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import type { CarouselSlide } from "@/app/types";

interface ImageCarouselProps {
  slides: CarouselSlide[];
  className?: string;
  showCaption?: boolean;
  aspectRatio?: string;
}

export default function ImageCarousel({
  slides,
  className = "",
  showCaption = true,
  aspectRatio = "aspect-[16/9]",
}: ImageCarouselProps) {
  const [current, setCurrent] = useState(0);

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length);
  }, [slides.length]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <div className={className}>
      <div className="relative">
        <div className={`relative overflow-hidden rounded-2xl bg-slate-200 shadow-xl ring-1 ring-slate-200/80 ${aspectRatio}`}>
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className="absolute inset-0 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${(i - current) * 100}%)` }}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 600px"
              priority={i === 0}
            />
            {showCaption && (
              <>
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                  <h3 className="font-serif text-xl font-bold sm:text-2xl">{slide.title}</h3>
                  <p className="mt-1 text-amber-200/90 text-sm">{slide.caption}</p>
                </div>
              </>
            )}
          </div>
        ))}
        </div>

        <button
        type="button"
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-lg transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
        aria-label="Previous slide"
      >
        <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-lg transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
        aria-label="Next slide"
      >
        <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      </div>

      <div className="flex justify-center gap-2 mt-3">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className="h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
            style={{
              width: i === current ? 24 : 8,
              backgroundColor: i === current ? "rgb(217 119 6)" : "rgb(203 213 225)",
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
