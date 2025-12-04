import { HavenAssets, loadHavenPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadHavenPage("contact.html");

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description
};

export default function HavenContact() {
  return (
    <>
      <HavenAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
