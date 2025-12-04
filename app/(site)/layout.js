import Script from "next/script";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export default function SiteLayout({ children }) {
  return (
    <>
      <Script id="ld-org" type="application/ld+json" strategy="beforeInteractive">
        {`{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Locava",
          "url": "https://www.locava.ca",
          "logo": "https://www.locava.ca/images/new-logo-google.png",
          "description": "Professional web design agency creating high-performing websites with clear process, sharp design, and measurable results for BC businesses.",
          "sameAs": [
            "https://www.instagram.com/locava.ca/",
            "https://www.linkedin.com/company/locava-canada/"
          ]
        }`}
      </Script>
      <Script id="ld-breadcrumbs" type="application/ld+json" strategy="beforeInteractive">
        {`{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [{
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.locava.ca/"
          }]
        }`}
      </Script>
      <Script id="ld-localbusiness" type="application/ld+json" strategy="beforeInteractive">
        {`{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Locava",
          "logo": "https://www.locava.ca/images/new-logo-google.png",
          "image": "https://www.locava.ca/images/new-logo-google.png",
          "url": "https://www.locava.ca",
          "description": "Professional Web Design for British Columbia Businesses. Locava builds high-performing websites with clear process, sharp design, and measurable results.",
          "telephone": "+1-236-995-0243",
          "email": "info@locava.ca",
          "priceRange": "$$",
          "areaServed": {
            "@type": "GeoCircle",
            "geoMidpoint": {
              "@type": "GeoCoordinates",
              "latitude": 49.2827,
              "longitude": -123.1207
            },
            "geoRadius": 50000
          },
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Vancouver",
            "addressRegion": "BC",
            "addressCountry": "CA"
          },
          "sameAs": [
            "https://www.instagram.com/locava.ca/",
            "https://www.linkedin.com/company/locava-canada/"
          ]
        }`}
      </Script>
      <Script id="ld-faq" type="application/ld+json" strategy="beforeInteractive">
        {`{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [{
            "@type": "Question",
            "name": "How does the four-sprint build work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We move through discovery, copy, design, and development in four weekly sprints. Each sprint ends with a Loom recap, Trello checklist, and clear approval steps so you always know what's next."
            }
          }, {
            "@type": "Question",
            "name": "What results can we expect from a Launch Sprint?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Launch Sprint covers up to four core pages, a lead form or booking embed, baseline SEO, and performance tuned for fast, accessible loads. Early partners also receive analytics dashboards, review prompts, and launch-day announcement templates."
            }
          }, {
            "@type": "Question",
            "name": "What do you need from us before we start?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A 30-minute discovery call, your existing assets, and a primary contact for approvals. We provide content prompts, shot lists, and scripts so gathering materials is fast and organized."
            }
          }, {
            "@type": "Question",
            "name": "Can you migrate our current site without losing SEO?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. We audit every page, map redirects, migrate content, and set up analytics and Google Business so rankings and historical data stay intact. Launch includes QA on multiple devices."
            }
          }, {
            "@type": "Question",
            "name": "Who handles copywriting and photography?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It's collaborative. You share raw details and testimonials; we polish messaging, craft AI-assisted drafts, and curate stock or coordinate local photographers so visuals feel like your brand."
            }
          }, {
            "@type": "Question",
            "name": "What happens after launch?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You receive training videos, SOPs, and password management plus a 30-day optimization audit focused on analytics, leads, and quick wins. We can continue on retainer or hand off a complete playbook to your team."
            }
          }]
        }`}
      </Script>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
