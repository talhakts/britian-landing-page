import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { FeaturedVideos } from "@/components/FeaturedVideos";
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
      <FeaturedVideos />
      <ExploreSection />
      <BrandStatement />
      <YouTubeCTA />
      <Footer />
    </main>
  );
}
