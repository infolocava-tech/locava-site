import { loadPage } from "../../../lib/loadHtml";
import PortfolioCursor from "../../../components/PortfolioCursor";

const { body: html, metadata: pageMetadata } = loadPage("portfolio.html");

export default function PortfolioPage() {
  return (
    <>
      <PortfolioCursor />
      <div
        dangerouslySetInnerHTML={{ __html: html }}
        suppressHydrationWarning
      />
    </>
  );
}

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  alternates: pageMetadata.canonical ? { canonical: pageMetadata.canonical } : undefined
};
