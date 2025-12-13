import Hero from "../components/home/Hero";
import ValueParams from "../components/home/ValueParams";
import ServiceList from "../components/home/ServiceList";
import ProofPoints from "../components/home/ProofPoints";
import JourneyParallax from "../components/home/JourneyParallax";
import PilotProgram from "../components/home/PilotProgram";
import InsideLocava from "../components/home/InsideLocava";
import FAQ from "../components/home/FAQ";
import CTA from "../components/home/CTA";

export const metadata = {
  title: "Locava | Full-Stack Web & Systems Development",
  description: "Locava designs, builds, and supports full-stack web platforms, APIs, and data systems for teams that need reliable digital operations.",
  alternates: {
    canonical: "https://www.locava.ca/"
  },
  openGraph: {
    type: "website",
    url: "https://www.locava.ca/",
    title: "Locava | Full-Stack Web & Systems Development",
    description: "Locava designs, builds, and supports full-stack web platforms, APIs, and data systems for teams that need reliable digital operations.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  },
  twitter: {
    card: "summary_large_image",
    url: "https://www.locava.ca/",
    title: "Locava | Full-Stack Web & Systems Development",
    description: "Locava designs, builds, and supports full-stack web platforms, APIs, and data systems for teams that need reliable digital operations.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  }
};

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <ValueParams />
      <ServiceList />
      <ProofPoints />
      <JourneyParallax />
      <PilotProgram />
      <InsideLocava />
      <FAQ />
      <CTA />
    </main>
  );
}
