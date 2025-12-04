import { AwaraPropertyAssets, loadAwaraPage } from "../../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("properties/property-2.html");

export const metadata = {
  title: pageMetadata.title || "Property Details | Awara Realty",
  description: pageMetadata.description || "View detailed information about this premium property.",
};

export default function AwaraProperty2() {
  return (
    <>
      <AwaraPropertyAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
