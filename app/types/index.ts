export interface NavLink {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

export interface ClassItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  slug: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface InstrumentItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface CarouselSlide {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface WhyUsStep {
  step: number;
  title: string;
  description: string;
}
