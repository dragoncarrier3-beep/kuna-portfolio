import MotionProvider from "@/components/MotionProvider";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import Hero from "@/components/hero/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/work/Work";
import { ManifestoWhy, Stack } from "@/components/Sections";
import Services from "@/components/Services";
import AiFeatures from "@/components/AiFeatures";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Lightbox from "@/components/Lightbox";
import Interactions from "@/components/Interactions";

export default function Home() {
  return (
    <>
      <MotionProvider />
      <Loader />
      <Cursor />
      <a href="#main" className="fixed top-2 -left-[999px] z-[200] rounded-lg bg-ink px-3.5 py-2 text-white focus:left-2">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Work />
        <ManifestoWhy />
        <Services />
        <AiFeatures />
        <Stack />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Lightbox />
      <Interactions />
    </>
  );
}
