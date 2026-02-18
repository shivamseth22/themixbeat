"use client";

import SectionLabel from "@/app/components/ui/SectionLabel";
import Button from "@/app/components/ui/Button";
import ImageCarousel from "@/app/components/ui/ImageCarousel";
import { tagline } from "@/app/data/site";
import { carouselSlides } from "@/app/data/carousel";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32">
      {/* Background */}
      <div className="absolute inset-0 z-0 bg-amber-50">
        <img
          src="/images/hero-bg.svg"
          alt=""
          className="h-full w-full object-cover object-center"
          aria-hidden
        />
      </div>
      <div className="absolute inset-0 z-[1] bg-linear-to-b from-white/50 via-white/30 to-white/40" />
      <div className="absolute right-0 top-1/4 z-[1] h-[28rem] w-[28rem] rounded-full bg-amber-200/25 blur-3xl" />
      <div className="absolute bottom-1/4 left-0 z-[1] h-72 w-72 rounded-full bg-amber-100/40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left: Content */}
          <div className="order-1 text-center lg:order-1 lg:text-left">
            <SectionLabel>{tagline}</SectionLabel>
            <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              The Mix Beat
              <span className="block text-amber-600">Music Academy</span>
            </h1>
            <p className="mt-6 text-lg font-medium text-slate-700 sm:text-xl">
              One of the best music academies in Ayodhya.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Button href="/book-trial">Book a free trial</Button>
              <Button href="#classes" variant="secondary">
                View programs
              </Button>
            </div>
          </div>

          {/* Right: Carousel */}
          <div className="order-2 lg:order-2">
            <ImageCarousel
              slides={carouselSlides}
              showCaption={true}
              className="max-w-xl mx-auto lg:max-w-none"
              aspectRatio="aspect-[4/3] sm:aspect-[16/9]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
