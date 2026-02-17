import { testimonials } from "@/app/data/testimonials";
import SectionLabel from "@/app/components/ui/SectionLabel";

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            What students & parents say
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Real stories from our community.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <blockquote
              key={i}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-slate-600 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-5">
                <cite className="not-italic">
                  <span className="font-semibold text-slate-900">{t.author}</span>
                  <span className="text-slate-500"> — {t.role}</span>
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
