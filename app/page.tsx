import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import Hero from "@/app/components/sections/Hero";
import MusicCarousel from "@/app/components/sections/MusicCarousel";
import ClassGrid from "@/app/components/sections/ClassGrid";
import About from "@/app/components/sections/About";
import Testimonials from "@/app/components/sections/Testimonials";
import JoinCta from "@/app/components/sections/JoinCta";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <main>
        <Hero />
        <MusicCarousel />
        <ClassGrid />
        <About />
        <Testimonials />
        <JoinCta />
      </main>
      <Footer />
    </div>
  );
}
