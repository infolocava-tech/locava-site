import { AwaraBlogAssets, loadAwaraPage } from "../../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("blog/market-trends-2025.html");

export const metadata = {
  title: pageMetadata.title || "Market Trends 2025 | Awara Realty",
  description: pageMetadata.description || "Major developments influencing today's property market.",
};

export default function AwaraBlogMarketTrends() {
  return (
    <>
      <AwaraBlogAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
