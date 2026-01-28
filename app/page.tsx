import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ValueProposition } from "@/components/sections/ValueProposition";
import { FeaturedMenu } from "@/components/sections/FeaturedMenu";
import { Experience } from "@/components/sections/Experience";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ValueProposition />
        <FeaturedMenu />
        <Experience />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
