import React from 'react';

export const metadata = {
  title: "Terms of Service | Locava",
  description: "Terms and conditions governing the use of Locava's website and services.",
  alternates: {
    canonical: "https://www.locava.ca/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="section section--light">
      <div className="container">
        <div style={{ maxWidth: '80ch', margin: '0 auto', padding: '4rem 0' }}>
          <h1 className="section__heading" style={{ marginBottom: '2rem' }}>Terms of Service</h1>
          <p className="section__subheading" style={{ marginBottom: '3rem' }}>Last Updated: December 3, 2024</p>

          <div className="text-content" style={{ lineHeight: 1.6, fontSize: '1.1rem' }}>
            <p>These Terms of Service ("Terms") govern your access to and use of the Locava website (locava.ca) and services. By accessing or using the Service, you agree to be bound by these Terms.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>1. Services</h2>
            <p>Locava provides web design, development, and digital strategy services. Specific deliverables, timelines, and costs for client projects are defined in separate project proposals or contracts ("Service Agreements"). In the event of a conflict between these Terms and a Service Agreement, the Service Agreement shall control.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>2. Intellectual Property</h2>
            <p>The Site and its original content, features, and functionality are owned by Locava and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
            <p style={{ marginTop: '1rem' }}>Upon full payment for services rendered, Locava grants the Client a perpetual, non-exclusive license to use the final deliverables (website code, designs) for their intended business purpose.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>3. Limitation of Liability</h2>
            <p>In no event shall Locava, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>4. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with the laws of British Columbia, Canada, without regard to its conflict of law provisions.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>5. Changes</h2>
            <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>6. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at:</p>
            <p style={{ marginTop: '1rem' }}>
              <strong>Locava</strong><br />
              <a href="mailto:info@locava.ca" style={{ color: 'var(--color-primary)' }}>info@locava.ca</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
