import PortfolioCursor from "../../../components/PortfolioCursor";
import PortfolioHero from "../../components/portfolio/PortfolioHero";
import PortfolioGrid from "../../components/portfolio/PortfolioGrid";
import PortfolioReview from "../../components/portfolio/PortfolioReview";

export const metadata = {
  title: "Locava | Portfolio",
  description: "Browse recent Locava web design projects, see sector highlights, and explore our case study format.",
  alternates: {
    canonical: "https://www.locava.ca/portfolio"
  },
  openGraph: {
    type: "website",
    url: "https://www.locava.ca/portfolio",
    title: "Locava | Portfolio",
    description: "Browse recent Locava web design projects, see sector highlights, and explore our case study format.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  },
  twitter: {
    card: "summary_large_image",
    url: "https://www.locava.ca/portfolio",
    title: "Locava | Portfolio",
    description: "Browse recent Locava web design projects, see sector highlights, and explore our case study format.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  }
};

export default function PortfolioPage() {
  return (
    <main id="main">
      <PortfolioCursor />
      <PortfolioHero />
      <PortfolioGrid />
      <PortfolioReview />
    </main>
  );
}
