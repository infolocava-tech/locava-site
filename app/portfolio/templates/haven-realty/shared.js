import Script from "next/script";
import { loadPage } from "../../../../lib/loadHtml";
import { lenisInitScript } from "../common";

const assetBase = "/portfolio/templates/haven-realty/";

export const loadHavenPage = (file) =>
  loadPage(`portfolio/templates/haven-realty/${file}`, { assetBase });

export function HavenAssets() {
  return (
    <>
      <link rel="stylesheet" href={`${assetBase}styles.css`} />
      <Script src={`${assetBase}scripts.js`} strategy="afterInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/lenis@1.0.42/dist/lenis.min.js" strategy="afterInteractive" />
      <Script id="haven-lenis" strategy="afterInteractive">
        {lenisInitScript}
      </Script>
    </>
  );
}
