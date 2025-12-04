import { loadPage } from "../../lib/loadHtml";

const { body: html, metadata: pageMetadata } = loadPage("index.html");

export default function HomePage() {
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
