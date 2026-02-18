import type { InstrumentItem } from "@/app/types";

// Unsplash images - free, high quality, hotlink-friendly
// Guitar: wooden guitar on floor (unsplash.com/photos/...-uGUo6yZSFD0)
// Piano, harmonium, etc: best Unsplash alternatives (iStock blocks hotlinking)
export const instruments: InstrumentItem[] = [
  {
    id: "guitar",
    title: "Guitar",
    image: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?w=800&q=80",
    alt: "Acoustic guitar on wooden floor",
  },
  {
    id: "piano",
    title: "Piano",
    image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&q=80",
    alt: "Piano keyboard",
  },
  {
    id: "drum",
    title: "Drum",
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&q=80",
    alt: "Drum set",
  },
  {
    id: "flute",
    title: "Flute",
    image: "https://images.unsplash.com/photo-1645772647876-76f184a402a1?w=800&q=80",
    alt: "Flute - Indian flute",
  },
  {
    id: "harmonium",
    title: "Harmonium",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80",
    alt: "Harmonium - Indian keyboard instrument",
  },
  {
    id: "tabla",
    title: "Tabla",
    image: "https://images.unsplash.com/photo-1633411988188-6e63354a9019?w=800&q=80",
    alt: "Tabla - person playing tabla",
  },
];
