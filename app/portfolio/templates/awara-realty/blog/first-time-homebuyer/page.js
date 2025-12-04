import { AwaraBlogAssets, loadAwaraPage } from "../../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("blog/first-time-homebuyer.html");

export const metadata = {
  title: pageMetadata.title || "First-Time Homebuyer Guide | Awara Realty",
  description: pageMetadata.description || "Essential information for first-time home buyers.",
};

export default function AwaraBlogFirstTime() {
  return (
    <>
      <AwaraBlogAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
