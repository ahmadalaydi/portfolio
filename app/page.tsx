import { HomeCases } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { Architecture, BlueprintDetail, Hero, Pillars, Stack, Timeline } from "@/components/Sections";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Pillars />
      <Architecture />
      <HomeCases />
      <BlueprintDetail />
      <Stack />
      <Timeline />
      <Contact />
    </main>
  );
}
