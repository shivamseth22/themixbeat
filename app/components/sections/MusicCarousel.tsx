import SectionLabel from "@/app/components/ui/SectionLabel";

const YOUTUBE_EMBED_URL = "https://www.youtube.com/embed/MdzAkjyh-V8?si=Unq7ydYoRizZ8kwu";

export default function MusicCarousel() {
  return (
    <section id="gallery" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionLabel>Gallery</SectionLabel>
          <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Explore our world
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            Instruments, vocals, and the joy of learning—see what happens inside our studios.
          </p>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl shadow-xl ring-1 ring-slate-200/80">
            <div className="relative aspect-video w-full">
              <iframe
                src={YOUTUBE_EMBED_URL}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
