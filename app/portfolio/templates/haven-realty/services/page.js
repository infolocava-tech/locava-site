import { HavenAssets, loadHavenPage } from "../shared";

const { body: html, metadata: pageMetadata } = loadHavenPage("services.html");

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description
};

export default function HavenServices() {
  return (
    <>
      <HavenAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
