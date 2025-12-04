import React from 'react';

export const metadata = {
  title: "Privacy Policy | Locava",
  description: "Locava's privacy policy outlining how we collect, use, and protect your personal information.",
  alternates: {
    canonical: "https://www.locava.ca/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="section section--light">
      <div className="container">
        <div style={{ maxWidth: '80ch', margin: '0 auto', padding: '4rem 0' }}>
          <h1 className="section__heading" style={{ marginBottom: '2rem' }}>Privacy Policy</h1>
          <p className="section__subheading" style={{ marginBottom: '3rem' }}>Last Updated: December 3, 2024</p>

          <div className="text-content" style={{ lineHeight: 1.6, fontSize: '1.1rem' }}>
            <p>At Locava ("we," "us," or "our"), we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website locava.ca (the "Site").</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>1. Information We Collect</h2>
            <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', margin: '1rem 0' }}>
              <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, phone number, and company name, that you voluntarily give to us when you fill out a contact form or request a quote.</li>
              <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.</li>
            </ul>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>2. Use of Your Information</h2>
            <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
            <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', margin: '1rem 0' }}>
              <li>Respond to your inquiries and provide customer support.</li>
              <li>Send you a newsletter or marketing information (only if you opt-in).</li>
              <li>Monitor and analyze usage and trends to improve your experience with the Site.</li>
              <li>Prevent fraudulent transactions, monitor against theft, and protect against criminal activity.</li>
            </ul>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>3. Disclosure of Your Information</h2>
            <p>We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information unless we provide users with advance notice. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>4. Security of Your Information</h2>
            <p>We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.</p>

            <h2 style={{ fontSize: '1.5rem', marginTop: '2.5rem', marginBottom: '1rem', fontWeight: 700 }}>5. Contact Us</h2>
            <p>If you have questions or comments about this Privacy Policy, please contact us at:</p>
            <p style={{ marginTop: '1rem' }}>
              <strong>Locava</strong><br />
              British Columbia, Canada<br />
              <a href="mailto:info@locava.ca" style={{ color: 'var(--color-primary)' }}>info@locava.ca</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
