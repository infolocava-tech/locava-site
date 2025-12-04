import Script from "next/script";
import "./globals.css";
import "./page-transitions.css";
import ErrorBoundary from "../components/ErrorBoundary";
import LinkInterceptor from "../components/LinkInterceptor";
import ScriptReinitializer from "../components/ScriptReinitializer";
import InitialLoader from "../components/InitialLoader";

export const metadata = {
  title: "Locava | Professional Web Design",
  description:
    "Locava builds high-performing websites for British Columbia businesses with clear process, sharp design, and measurable results.",
  metadataBase: new URL("https://www.locava.ca"),
  openGraph: {
    title: "Locava | Professional Web Design",
    description:
      "Locava builds high-performing websites for British Columbia businesses with clear process, sharp design, and measurable results.",
    url: "https://www.locava.ca/",
    siteName: "Locava",
    images: [
      {
        url: "https://www.locava.ca/images/laptop-showing-locava.webp",
        width: 1200,
        height: 630,
        alt: "Locava high-performing website preview"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Locava | Professional Web Design",
    description:
      "Locava builds high-performing websites for British Columbia businesses with clear process, sharp design, and measurable results.",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"]
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=4" },
      { url: "/favicon-16.png", sizes: "16x16" },
      { url: "/favicon-32.png", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" }
    ],
    apple: [{ url: "/apple-touch-icon.png?v=4", sizes: "180x180" }]
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#000000",
  viewportFit: "cover"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-TileImage" content="/icon-512.png" />
      </head>
      <body suppressHydrationWarning>
        <LinkInterceptor />
        <ScriptReinitializer />
        <InitialLoader />

        {/* Initial Loading Screen */}
        <div className="initial-loading-screen" suppressHydrationWarning>
          <div className="loading-text" suppressHydrationWarning></div>
        </div>

        <ErrorBoundary>
          {children}
        </ErrorBoundary>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-NBGQVP5XVE" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-NBGQVP5XVE');
        `}
        </Script>
        <Script src="/preload.js" strategy="afterInteractive" />
        <Script src="/apple-animations.js" strategy="afterInteractive" />
        <Script src="/scripts.js" strategy="afterInteractive" />
        <Script src="/scripts/analytics-consent.js" strategy="afterInteractive" />

        {/* Global visibility handler for laptop sleep/wake */}
        <Script id="visibility-handler" strategy="afterInteractive">
          {`
            (function() {
              // Handle page visibility changes (laptop sleep/wake, tab switching)
              document.addEventListener('visibilitychange', function() {
                if (!document.hidden) {
                  // Page became visible (laptop woke up or tab switched back)

                  // Re-initialize portfolio cursor if it exists
                  if (typeof window.initPortfolioCursor === 'function') {
                    setTimeout(() => {
                      window.initPortfolioCursor();
                    }, 100);
                  }

                  // Re-initialize navigation if it exists
                  if (typeof window.initializeArqosNav === 'function') {
                    setTimeout(() => {
                      window.initializeArqosNav();
                    }, 100);
                  }

                  // Trigger a custom event for other scripts to listen to
                  window.dispatchEvent(new CustomEvent('pageWakeUp'));
                }
              });

              // Handle window focus/blur events
              window.addEventListener('focus', function() {
                // Window regained focus
                window.dispatchEvent(new CustomEvent('pageWakeUp'));
              });
            })();
          `}
        </Script>

        {/* Structured Data (JSON-LD) for SEO */}
        <Script
          id="json-ld-root"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebDesignCompany",
              "name": "Locava",
              "url": "https://www.locava.ca",
              "logo": "https://www.locava.ca/icon.png",
              "address": {
                "@type": "PostalAddress",
                "addressRegion": "British Columbia",
                "addressCountry": "CA"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1-236-995-0243",
                "contactType": "customer service"
              }
            })
          }}
        />
      </body>
    </html>
  );
}
