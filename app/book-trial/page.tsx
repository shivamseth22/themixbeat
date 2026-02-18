import type { Metadata } from "next";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import SectionLabel from "@/app/components/ui/SectionLabel";
import { googleFormEmbedUrl, contact } from "@/app/data/site";

export const metadata: Metadata = {
  title: "Book a Free Trial — TheMixBeat",
  description: "Book your first music lesson. Pick your program, choose a time, and experience a lesson with no commitment.",
};

export default function BookTrialPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <main className="pt-24 pb-16 sm:pt-28 sm:pb-24">
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionLabel>Free trial</SectionLabel>
            <h1 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
              Book your first lesson
            </h1>
            <p className="mt-4 text-slate-600">
              Pick your program, choose a time, and experience a lesson with no commitment.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg ring-1 ring-slate-200/80">
            <div className="relative h-[75vh] w-full min-h-[500px] max-h-[900px]">
              <iframe
                src={googleFormEmbedUrl}
                title="Book a free trial — The Mix Beat Academy"
                className="absolute left-0 top-0 h-full w-full border-0"
              />
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Prefer to call?{" "}
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="font-medium text-amber-600 hover:underline"
            >
              {contact.phone}
            </a>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
