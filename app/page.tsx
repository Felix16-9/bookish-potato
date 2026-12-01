import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import Lifecycle from "@/components/home/Lifecycle";
import Showcase from "@/components/home/Showcase";
import Stories from "@/components/home/Stories";
import Ecosystem from "@/components/home/Ecosystem";
import GetStarted from "@/components/home/GetStarted";
import FAQ from "@/components/sections/FAQ";
import { SHOWCASES } from "@/lib/home";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Lifecycle />
        <div id="platforms" className="relative z-10 scroll-mt-16 rounded-b-panel bg-magnolia pt-6">
          {SHOWCASES.map((s) => (
            <Showcase key={s.id} s={s} />
          ))}
        </div>
        <Stories />
        <Ecosystem />
        <FAQ />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
