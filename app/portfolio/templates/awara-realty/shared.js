import Script from "next/script";
import { loadPage } from "../../../../lib/loadHtml";
import AwaraCursor from "./components/AwaraCursor";

const assetBase = "/portfolio/templates/awara-realty/";
const awaraContactPath = "/portfolio/templates/awara-realty/contact";

// Normalize links that accidentally point to the main Locava contact page
const normalizeAwaraLinks = (body) => {
  // Match /contact, contact.html, and absolute awara contact paths, preserving queries/fragments
  const contactPattern = /href="(?:\/)?(?:portfolio\/templates\/awara-realty\/)?contact(?:\.html)?([^"]*)"/gi;
  // Match index links so they stay on the clean base route
  const indexPattern = /href="(?:\/)?(?:portfolio\/templates\/awara-realty\/)?index(?:\.html)?([^"]*)"/gi;

  return body
    .replace(contactPattern, (_match, trailing) => `href="${awaraContactPath}${trailing}"`)
    .replace(indexPattern, (_match, trailing) => `href="/portfolio/templates/awara-realty${trailing}"`);
};

export const loadAwaraPage = (file) => {
  const { body, metadata } = loadPage(`portfolio/templates/awara-realty/${file}`, { assetBase, preserveHeaderFooter: true });
  return {
    body: normalizeAwaraLinks(body),
    metadata
  };
};

const lenisInitScript = `
  // Disable Lenis on touch/coarse pointers to keep mobile scrolling native
  const awaraIsCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (awaraIsCoarse && window.lenis && typeof window.lenis.destroy === 'function') {
    window.lenis.destroy();
    window.lenis = null;
  }
  if (awaraIsCoarse) {
    window.dispatchEvent(new CustomEvent('lenisReady', { detail: null }));
  }
  if (!awaraIsCoarse && typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    window.lenis = lenis;
    window.dispatchEvent(new CustomEvent('lenisReady', { detail: lenis }));
  }
`;

export function AwaraAssets() {
  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Italiana&family=Manrope:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* CSS Files */}
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/style.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/mobile-optimization.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/footer-redesign.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/home-exclusive-properties.css" />

      {/* GSAP */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />

      {/* Lenis Smooth Scroll */}
      <Script
        src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"
        strategy="afterInteractive"
      />

      {/* Custom Scripts */}
      <Script src="/portfolio/templates/awara-realty/assets/js/awara-link-handler.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/main.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/animations.js" strategy="afterInteractive" />

      {/* Lenis Init */}
      <Script id="awara-lenis" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: lenisInitScript }} />

      <AwaraCursor />
    </>
  );
}

// Blog-specific assets (no home-exclusive-properties.css)
export function AwaraBlogAssets() {
  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Italiana&family=Manrope:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* CSS Files - Blog specific (no home-exclusive-properties.css) */}
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/style.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/mobile-optimization.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/footer-redesign.css" />

      {/* GSAP */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />

      {/* Lenis Smooth Scroll */}
      <Script
        src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"
        strategy="afterInteractive"
      />

      {/* Custom Scripts */}
      <Script src="/portfolio/templates/awara-realty/assets/js/awara-link-handler.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/main.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/animations.js" strategy="afterInteractive" />

      {/* Lenis Init */}
      <Script id="awara-lenis-blog" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: lenisInitScript }} />

      <AwaraCursor />
    </>
  );
}

export function AwaraPropertyAssets() {
  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Italiana&family=Manrope:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* CSS Files */}
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/style.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/mobile-optimization.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/footer-redesign.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/property-detail.css" />

      {/* GSAP */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />

      {/* Lenis Smooth Scroll */}
      <Script
        src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"
        strategy="afterInteractive"
      />

      {/* Custom Scripts */}
      <Script src="/portfolio/templates/awara-realty/assets/js/awara-link-handler.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/main.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/animations.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/property-detail.js" strategy="afterInteractive" />

      {/* Lenis Init */}
      <Script id="awara-lenis-property" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: lenisInitScript }} />

      <AwaraCursor />
    </>
  );
}

export function AwaraPropertiesListAssets() {
  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Italiana&family=Manrope:wght@400;500;600;700&family=Raleway:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* CSS Files */}
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/style.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/mobile-optimization.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/footer-redesign.css" />
      <link rel="stylesheet" href="/portfolio/templates/awara-realty/assets/css/properties-page.css" />

      {/* GSAP */}
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"
        strategy="afterInteractive"
      />

      {/* Lenis Smooth Scroll */}
      <Script
        src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"
        strategy="afterInteractive"
      />

      {/* Custom Scripts */}
      <Script src="/portfolio/templates/awara-realty/assets/js/awara-link-handler.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/main.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/animations.js" strategy="afterInteractive" />
      <Script src="/portfolio/templates/awara-realty/assets/js/properties-filter.js" strategy="afterInteractive" />

      {/* Lenis Init */}
      <Script id="awara-lenis-properties" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: lenisInitScript }} />

      <AwaraCursor />
    </>
  );
}
