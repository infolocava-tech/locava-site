import FAQHero from "../../components/faq/FAQHero";
import FAQList from "../../components/faq/FAQList";
import FAQCTA from "../../components/faq/FAQCTA";

export const metadata = {
  title: "Locava | FAQ",
  description: "Find answers to Locava’s frequently asked questions about timelines, pricing, hosting, and web design process.",
  alternates: {
    canonical: "https://www.locava.ca/faq"
  },
  openGraph: {
    type: "website",
    url: "https://www.locava.ca/faq",
    title: "Locava | FAQ",
    description: "Find answers to Locava's frequently asked questions about timelines, pricing, hosting, and web design process.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  },
  twitter: {
    card: "summary_large_image",
    url: "https://www.locava.ca/faq",
    title: "Locava | FAQ",
    description: "Find answers to Locava's frequently asked questions about timelines, pricing, hosting, and web design process.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  }
};

export default function FAQPage() {
  return (
    <main id="main">
      <FAQHero />
      <FAQList />
      <FAQCTA />
    </main>
  );
}
