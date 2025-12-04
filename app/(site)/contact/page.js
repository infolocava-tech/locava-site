import ContactForm from "../../../components/ContactForm";

export const metadata = {
  title: "Locava | Contact",
  description:
    "Contact Locava to discuss your website project, request pricing, or schedule a strategy call.",
  alternates: {
    canonical: "https://www.locava.ca/contact",
  },
  openGraph: {
    title: "Locava | Contact",
    description:
      "Contact Locava to discuss your website project, request pricing, or schedule a strategy call.",
    url: "https://www.locava.ca/contact",
    type: "website",
    images: ["https://www.locava.ca/images/laptop-showing-locava.webp"],
  },
};

export default function ContactPage() {
  return (
    <main id="main">
      <section
        id="contact-hero"
        className="section section--light section--tight section--page-hero section--page-hero--deep"
      >
        <div className="container">
          <div
            className="stack"
            style={{
              maxWidth: "60ch",
              marginInline: "auto",
              textAlign: "center",
              alignItems: "center",
            }}
          >
            <h1 className="section__heading">Let’s plan your project</h1>
            <p className="section__subheading">
              Share a few details below and you’ll hear back within one business day
              with a roadmap, pricing range, and available build windows.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact-section"
        className="section section--dark contact-section-redesign"
      >
        <div className="container">
          <div className="contact-redesign-grid">
            <aside
              className="contact-redesign-image"
              aria-label="Locava business card"
            >
              <div className="contact-image-wrapper">
                <img
                  src="/images/Locava-contact.png"
                  alt="Locava business card"
                  loading="lazy"
                  decoding="async"
                />
                <div className="contact-image-info">
                  <div className="contact-info-item">
                    <span className="contact-info-label">Email</span>
                    <a
                      className="contact-info-value"
                      href="mailto:info@locava.ca"
                    >
                      info@locava.ca
                    </a>
                  </div>
                  <div className="contact-info-item">
                    <span className="contact-info-label">Phone</span>
                    <a
                      className="contact-info-value"
                      href="tel:+12369950243"
                    >
                      +1 (236) 995-0243
                    </a>
                  </div>
                  <div className="contact-info-item">
                    <span className="contact-info-label">Location</span>
                    <span className="contact-info-value">
                      British Columbia, Canada
                    </span>
                  </div>
                  <div className="contact-info-item">
                    <span className="contact-info-label">Office hours</span>
                    <span className="contact-info-value">
                      Mon–Fri · 9am–5pm PT
                    </span>
                  </div>
                </div>
              </div>
            </aside>
            <div className="contact-redesign-form">
              <div className="contact-form-header">
                <p
                  className="section__eyebrow"
                  style={{ color: "rgba(255, 255, 255, 0.7)" }}
                >
                  C-01
                </p>
                <h2
                  className="section__heading"
                  style={{ color: "var(--color-white)", marginBottom: "12px" }}
                >
                  Start the conversation
                </h2>
                <p
                  style={{
                    color: "rgba(255, 255, 255, 0.8)",
                    fontSize: "1.05rem",
                    lineHeight: "1.6",
                  }}
                >
                  Share your project details and we'll get back to you within one
                  business day with a roadmap and pricing.
                </p>
              </div>

              <div
                id="form-messages"
                className="form-messages"
                aria-live="polite"
                aria-atomic="true"
              >
                {/* React Contact Form Component */}
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact-next" className="section section--light section--tight">
        <div className="container">
          <header
            className="section__header"
            style={{
              textAlign: "center",
              marginInline: "auto",
              maxWidth: "60ch",
            }}
          >
            <p className="section__eyebrow">C-02</p>
            <h2 className="section__heading">What happens after you reach out</h2>
            <p className="section__subheading">
              We keep the process lean so you get clarity fast and launch with
              confidence.
            </p>
          </header>
          <div className="card-grid">
            <article className="card">
              <div className="card__icon">01</div>
              <h3 className="card__title">Discovery call</h3>
              <p className="card__text">
                A 30-minute Zoom covering goals, audiences, and critical
                integrations. You’ll receive notes and recommended scope within 24
                hours.
              </p>
            </article>
            <article className="card">
              <div className="card__icon">02</div>
              <h3 className="card__title">Scope &amp; scheduling</h3>
              <p className="card__text">
                Review a detailed proposal with deliverables, sprint plan, and
                investment options. A 25% deposit secures your build window.
              </p>
            </article>
            <article className="card">
              <div className="card__icon">03</div>
              <h3 className="card__title">Launch support</h3>
              <p className="card__text">
                Weekly Loom recaps, content templates, and a 30-day optimization
                audit make launch week easy for your team.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
