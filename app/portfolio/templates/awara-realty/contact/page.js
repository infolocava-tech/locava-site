import { AwaraAssets, loadAwaraPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("contact.html");

export const metadata = {
  title: pageMetadata.title || "Get Started | Awara Realty",
  description: pageMetadata.description || "Contact Awara Realty to begin your property journey.",
};

export default function AwaraContact() {
  return (
    <>
      <AwaraAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
