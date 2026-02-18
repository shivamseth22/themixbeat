import type { NavLink } from "@/app/types";

export const siteName = "TheMixBeat";
export const tagline = "Music Academy · Learn Your Way";
export const established = "2010";

export const navLinks: NavLink[] = [
  { href: "#classes", label: "Programs" },
  { href: "#gallery", label: "Gallery" },
  { href: "#why-us", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "/book-trial", label: "Free Trial" },
];

/** Lead tutor for the About section. */
export const tutor = {
  name: "Saket Srivastava",
  degree: "Alankar → Post-graduate",
  image: "/images/tutor.jpeg",
};

export const footerLinks = {
  programs: [
    { label: "Vocal", href: "#classes" },
    { label: "Guitar", href: "#classes" },
    { label: "Piano", href: "#classes" },
    { label: "Drums", href: "#classes" },
    { label: "Violin", href: "#classes" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Contact", href: "/book-trial" },
    { label: "FAQs", href: "#" },
  ],
};

export const contact = {
  phone: "+91 123 456 7890",
  email: "hello@themixbeat.com",
};

/** Google Form URL for trial booking (opens in new tab). */
export const googleFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdmCFHJjW0EL03rK3RaJarg7s_SDwIC2f3XnnQX-CQFzsxIvA/viewform";

/** Same form as embedded iframe (use on book-trial page). */
export const googleFormEmbedUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdmCFHJjW0EL03rK3RaJarg7s_SDwIC2f3XnnQX-CQFzsxIvA/viewform?embedded=true";
