import { AwaraAssets, loadAwaraPage } from "./shared";

const { body: html, metadata: pageMetadata } = loadAwaraPage("index.html");

export const metadata = {
  title: pageMetadata.title || "Awara Realty | Premium Property Solutions",
  description: pageMetadata.description || "Discover premium real estate solutions with Awara Realty. Luxury homes, expert agents, and personalized service in California's most desirable locations.",
};

export default function AwaraHome() {
  return (
    <>
      <AwaraAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}

