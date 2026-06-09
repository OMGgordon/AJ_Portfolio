import Hero from "@/components/sections/Hero";
import DesignShowcase from "@/components/sections/DesignShowcase";
import Process from "@/components/sections/Process";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import AboutPreview from "@/components/sections/AboutPreview";
import Services from "@/components/sections/Services";
import ContactCTA from "@/components/sections/ContactCTA";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <main className="w-full">
      <Navigation />
      <Hero />
      <DesignShowcase />
      <Process />
      <FeaturedProjects />
      <AboutPreview />
      <Services />
      <ContactCTA />
    </main>
  );
}
