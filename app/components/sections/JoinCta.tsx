import Link from "next/link";
import SectionLabel from "@/app/components/ui/SectionLabel";
import { contact } from "@/app/data/site";

export default function JoinCta() {
  return (
    <section id="join" className="border-t border-slate-200 bg-linear-to-b from-amber-50 to-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <SectionLabel>Free trial</SectionLabel>
        <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
          Book your first lesson
        </h2>
        <p className="mt-4 text-slate-600">
          Pick your program, choose a time, and experience a lesson with no commitment.
        </p>
        <Link
          href="/book-trial"
          className="mt-6 inline-flex rounded-full bg-amber-500 px-8 py-3 text-base font-semibold text-white transition hover:bg-amber-600"
        >
          Book a free trial
        </Link>
        <p className="mt-5 text-sm text-slate-500">
          Or call us:{" "}
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="font-medium text-amber-600 hover:underline">
            {contact.phone}
          </a>
        </p>
      </div>
    </section>
  );
}
