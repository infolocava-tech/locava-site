import { loadPage } from "../../../lib/loadHtml";

const { body: html, metadata: pageMetadata } = loadPage("about.html");

export default function AboutPage() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: html }}
      suppressHydrationWarning
    />
  );
}

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  alternates: pageMetadata.canonical ? { canonical: pageMetadata.canonical } : undefined
};
