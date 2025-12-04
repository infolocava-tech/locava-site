import { loadPage } from "../../../lib/loadHtml";

const { body: html, metadata: pageMetadata } = loadPage("pricing.html");

export default function PricingPage() {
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
