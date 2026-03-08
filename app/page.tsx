import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import AboutStrip from "@/components/sections/AboutStrip";
import ContactCTA from "@/components/sections/ContactCTA";
import { projects } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork projects={projects} />
      <AboutStrip />
      <ContactCTA availableForWork={true} />
    </>
  );
}
