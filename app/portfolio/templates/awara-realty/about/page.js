import { AwaraAssets, loadAwaraPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("about.html");

export const metadata = {
  title: pageMetadata.title || "Our Story | Awara Realty",
  description: pageMetadata.description || "Learn about Awara Realty's commitment to excellence in real estate.",
};

export default function AwaraAbout() {
  return (
    <>
      <AwaraAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
