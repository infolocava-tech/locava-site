import { HavenAssets, loadHavenPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadHavenPage("about.html");

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description
};

export default function HavenAbout() {
  return (
    <>
      <HavenAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
