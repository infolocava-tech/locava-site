import { AwaraBlogAssets, loadAwaraPage } from "../../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("blog/sell-property-tips.html");

export const metadata = {
  title: pageMetadata.title || "Sell Your Property Tips | Awara Realty",
  description: pageMetadata.description || "Accelerate your sale and maximize your property value.",
};

export default function AwaraBlogSellTips() {
  return (
    <>
      <AwaraBlogAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
