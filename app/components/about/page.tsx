// app/about/page.tsx
"use client";

import AboutHero from "@/app/components/about/AboutHero";
import AboutIntro from "@/app/components/about/AboutIntro";
import FeatureGrid from "@/app/components/about/FeatureGrid";
import VisionMission from "@/app/components/about/VisionMission";
import ExperienceGrid from "@/app/components/about/ExperienceGrid";
import FAQ from "@/app/components/about/FAQ";
import EventsGrid from "@/app/components/about/EventsGrid";

export default function AboutPage() {
  return (
    <main className="bg-black text-white">
      <AboutHero />

      <section className="max-w-6xl mx-auto px-6 py-20">
        <AboutIntro />
      </section>

      <section className="bg-black/80">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <FeatureGrid />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <VisionMission />
      </section>

      <section className="bg-gradient-to-b from-[#050105] via-black to-[#050505]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <ExperienceGrid />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <FAQ />
      </section>

      <section className="bg-black/90">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <EventsGrid />
        </div>
      </section>
    </main>
  );
}
