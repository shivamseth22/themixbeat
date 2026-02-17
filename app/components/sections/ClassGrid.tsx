import Link from "next/link";
import Image from "next/image";
import { programs } from "@/app/data/programs";
import { instruments } from "@/app/data/instruments";
import SectionLabel from "@/app/components/ui/SectionLabel";

export default function ClassGrid() {
  return (
    <section id="classes" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Programs */}
        <div>
          <div className="text-center">
            <SectionLabel>Our programs</SectionLabel>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
              Vocal programs
            </h2>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {programs.map((prog) => (
              <article
                key={prog.id}
                className="group w-[calc(50%-0.375rem)] flex-[0_0_calc(50%-0.375rem)] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:border-amber-300 hover:shadow-lg sm:w-[calc(25%-0.5625rem)] sm:flex-[0_0_calc(25%-0.5625rem)]"
              >
                <Link href="/book-trial" className="block">
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                    <Image
                      src={prog.image}
                      alt={prog.alt}
                      fill
                      className="object-cover transition group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </div>
                  <h3 className="px-2 py-1.5 text-center font-serif text-sm font-semibold text-slate-900">
                    {prog.title}
                  </h3>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* Instruments */}
        <div className="mt-16">
          <div className="text-center">
            <SectionLabel>Instruments</SectionLabel>
            <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
              Learn an instrument
            </h2>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {instruments.map((inst) => (
              <article
                key={inst.id}
                className="group w-[calc(50%-0.375rem)] flex-[0_0_calc(50%-0.375rem)] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:border-amber-300 hover:shadow-lg sm:w-[calc(25%-0.5625rem)] sm:flex-[0_0_calc(25%-0.5625rem)]"
              >
                <Link href="/book-trial" className="block">
                  <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                    <Image
                      src={inst.image}
                      alt={inst.alt}
                      fill
                      className="object-cover transition group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                  </div>
                  <h3 className="px-2 py-1.5 text-center font-serif text-sm font-semibold text-slate-900">
                    {inst.title}
                  </h3>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
