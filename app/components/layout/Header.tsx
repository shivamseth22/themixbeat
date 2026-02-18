"use client";

import Link from "next/link";
import { useState } from "react";
import { siteName } from "@/app/data/site";

const navLinks = [
  { href: "/#classes", label: "Programs" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#why-us", label: "About" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/book-trial", label: "Free Trial" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
        >
          <span className="text-amber-600">{siteName}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-amber-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/book-trial"
          className="hidden rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600 md:inline-block"
        >
          Book a trial
        </Link>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-amber-600 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 text-slate-600 hover:text-amber-600"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/book-trial"
              className="mt-2 inline-flex justify-center rounded-full bg-amber-500 py-2.5 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Book a trial
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
