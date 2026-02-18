import Image from "next/image";
import SectionLabel from "@/app/components/ui/SectionLabel";
import { tutor } from "@/app/data/site";

export default function About() {
  return (
    <section id="why-us" className="border-t border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionLabel>About</SectionLabel>
          <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Meet your tutor
          </h2>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Tutor name & qualification */}
          <div className="text-center lg:text-left">
            <h3 className="font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
              {tutor.name}
            </h3>
            <p className="mt-3 text-lg font-medium text-amber-600">
              {tutor.degree}
            </p>
            <p className="mt-6 text-slate-600 leading-relaxed">
              Dedicated music educator with a passion for helping students find their voice—whether in vocal or instrumental. Learn in a supportive, structured environment at The Mix Beat Academy.
            </p>
          </div>

          {/* Right: Tutor photo */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative h-64 w-64 overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200/80 sm:h-80 sm:w-80">
              <Image
                src={tutor.image}
                alt={tutor.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 256px, 320px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
