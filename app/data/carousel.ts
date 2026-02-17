import type { CarouselSlide } from "@/app/types";

// Local images in public/images/carousel - no external fetch, works offline
export const carouselSlides: CarouselSlide[] = [
  { id: "Academy", title: "Classical Music", caption: "From chords to fingerstyle", image: "/images/carousel/1.jpeg", alt: "Guitar" },
  { id: "piano", title: "Piano", caption: "Classical to contemporary", image: "/images/carousel/2.jpeg", alt: "Piano" },
  { id: "Flute", title: "Flute", caption: "Rhythm and groove", image: "/images/carousel/3.jpeg", alt: "Drums" },
  { id: "guitar", title: "Guitar", caption: "Learn to play the guitar", image: "/images/carousel/4.jpeg", alt: "Vocal" },
  // { id: "strings", title: "Strings", caption: "Precision and expression", image: "/images/carousel/5.jpeg", alt: "Strings" },
  // { id: "studio", title: "Studio", caption: "Create and record", image: "/images/carousel/6.jpeg", alt: "Studio" },
];
