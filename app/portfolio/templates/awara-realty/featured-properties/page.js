import { AwaraPropertiesListAssets, loadAwaraPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("featured-properties.html");

export const metadata = {
  title: pageMetadata.title || "Premium Listings | Awara Realty",
  description: pageMetadata.description || "Browse our exclusive collection of premium properties.",
};

export default function AwaraFeaturedProperties() {
  return (
    <>
      <AwaraPropertiesListAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
