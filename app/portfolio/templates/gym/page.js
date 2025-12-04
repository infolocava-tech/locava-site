import Script from "next/script";
import { loadPage } from "../../../../lib/loadHtml";
import { lenisInitScript } from "../common";

const assetBase = "/portfolio/templates/gym/";
const { body: html, metadata: pageMetadata } = loadPage("portfolio/templates/gym/index.html", {
  assetBase
});

export const metadata = {
  title: pageMetadata.title,
  description: pageMetadata.description,
  robots: {
    index: false,
    follow: false
  }
};

export default function GymTemplate() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Bebas+Neue&display=swap"
        rel="stylesheet"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css" />
      <link rel="stylesheet" href={`${assetBase}css/style.css`} />

      <div dangerouslySetInnerHTML={{ __html: html }} suppressHydrationWarning />

      <Script src="https://unpkg.com/aos@2.3.1/dist/aos.js" strategy="afterInteractive" />
      <Script src={`${assetBase}js/script.js`} strategy="afterInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js" strategy="afterInteractive" />
      <Script id="gym-lenis" strategy="afterInteractive">
        {lenisInitScript}
      </Script>
    </>
  );
}
