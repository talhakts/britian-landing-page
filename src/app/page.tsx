import type { Metadata } from "next";
import { Films } from "@/components/Films";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MapSection } from "@/components/MapSection";
import { Photographers } from "@/components/Photographers";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <a href="#map" className="skip">
        Skip to the map
      </a>
      <Hero />
      <main>
        <MapSection />
        <Films />
        <Photographers />
      </main>
      <Footer />
    </>
  );
}
