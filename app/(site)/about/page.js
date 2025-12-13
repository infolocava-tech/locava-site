import AboutHero from "../../components/about/AboutHero";
import AboutValues from "../../components/about/AboutValues";
import AboutCredentials from "../../components/about/AboutCredentials";
import AboutVision from "../../components/about/AboutVision";
import AboutCTA from "../../components/about/AboutCTA";

export const metadata = {
  title: "Locava | About Our Full-Stack Team",
  description: "Learn how Locava plans, builds, and supports full-stack web platforms, APIs, integrations, and data systems for growing teams.",
  alternates: {
    canonical: "https://www.locava.ca/about"
  },
  openGraph: {
    type: "website",
    url: "https://www.locava.ca/about",
    title: "Locava | About Our Full-Stack Team",
    description: "Learn how Locava plans, builds, and supports full-stack web platforms, APIs, integrations, and data systems for growing teams.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  },
  twitter: {
    card: "summary_large_image",
    url: "https://www.locava.ca/about",
    title: "Locava | About Our Full-Stack Team",
    description: "Learn how Locava plans, builds, and supports full-stack web platforms, APIs, integrations, and data systems for growing teams.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  }
};

export default function AboutPage() {
  return (
    <main id="main">
      <AboutHero />
      <AboutValues />
      <AboutCredentials />
      <AboutVision />
      <AboutCTA />
    </main>
  );
}
