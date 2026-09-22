import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { ExploreSection } from "@/components/ExploreSection";
import { BrandStatement } from "@/components/BrandStatement";
import { YouTubeCTA } from "@/components/YouTubeCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <IntroSection />
      <ExploreSection />
      <BrandStatement />
      <YouTubeCTA />
      <Footer />
    </main>
  );
}
