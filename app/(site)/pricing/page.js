import PricingPlans from "../../components/pricing/PricingPlans";
import MaintenanceSEO from "../../components/pricing/MaintenanceSEO";
import Addons from "../../components/pricing/Addons";
import PricingProcess from "../../components/pricing/PricingProcess";
import PricingCTA from "../../components/pricing/PricingCTA";

export const metadata = {
  title: "Locava | Pricing & Packages for Full-Stack Web & Systems",
  description: "Compare Locava packages for full-stack web apps, backend services, integrations, and ongoing support. Clear tiers, defined feedback rounds, and custom quotes when needed.",
  alternates: {
    canonical: "https://www.locava.ca/pricing"
  },
  openGraph: {
    type: "website",
    url: "https://www.locava.ca/pricing",
    title: "Locava | Pricing & Packages for Full-Stack Web & Systems",
    description: "Compare Locava packages for full-stack web apps, backend services, integrations, and ongoing support. Clear tiers, defined feedback rounds, and custom quotes when needed.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  },
  twitter: {
    card: "summary_large_image",
    url: "https://www.locava.ca/pricing",
    title: "Locava | Pricing & Packages for Full-Stack Web & Systems",
    description: "Compare Locava packages for full-stack web apps, backend services, integrations, and ongoing support. Clear tiers, defined feedback rounds, and custom quotes when needed.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  }
};

export default function PricingPage() {
  return (
    <main id="main">
      <PricingPlans />
      <MaintenanceSEO />
      <Addons />
      <PricingProcess />
      <PricingCTA />
    </main>
  );
}
