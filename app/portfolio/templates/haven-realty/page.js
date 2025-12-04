import { HavenAssets, loadHavenPage } from "./shared";

const { body: html, metadata: pageMetadata } = loadHavenPage("index.html");

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function HavenRealtyHome() {
  return (
    <>
      <HavenAssets />
      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />
    </>
  );
}
