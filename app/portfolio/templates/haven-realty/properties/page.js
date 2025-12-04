import { HavenAssets, loadHavenPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadHavenPage("properties.html");

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description
};

export default function HavenProperties() {
  return (
    <>
      <HavenAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
