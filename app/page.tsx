import Hero from "@/components/sections/Hero";
import WorkSection from "@/components/sections/WorkSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactCTA from "@/components/sections/ContactCTA";
import { projects } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkSection projects={projects} />
      <AboutSection />
      <ContactCTA availableForWork={true} />
    </>
  );
}
