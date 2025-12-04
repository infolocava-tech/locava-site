'use client';

import React from 'react';
import styles from '../trademaster.module.css';

export default function TermsPage() {
    return (
        <div className={styles.pageContainer}>
            <div className={styles.wrapper}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.headingDisplay}>Terms of Service</h1>
                    <p className={styles.textLarge}>Last Updated: December 3, 2024</p>
                </div>

                <div className={`${styles.glass} ${styles.section}`} style={{ padding: '3rem', borderRadius: '1rem', marginTop: '2rem' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
                        <p style={{ marginBottom: '2rem' }}>
                            These Terms of Service ("Terms") govern your access to and use of the TradeMaster Pro website and services. By accessing or using the Service, you agree to be bound by these Terms.
                        </p>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>1. Services</h3>
                        <p>TradeMaster Pro provides home improvement, construction, and maintenance services. Specific project details, timelines, and costs are defined in separate service agreements or contracts signed before work begins.</p>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>2. Estimates and Quotes</h3>
                        <p>Online estimates generated via our Cost Estimator tool are for informational purposes only and do not constitute a binding offer. Final pricing is subject to an on-site inspection and detailed project scope assessment.</p>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>3. Intellectual Property</h3>
                        <p>The Site and its original content, features, and functionality are owned by TradeMaster Pro and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>4. Limitation of Liability</h3>
                        <p>In no event shall TradeMaster Pro, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.</p>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>5. Contact Us</h3>
                        <p>If you have any questions about these Terms, please contact us at:</p>
                        <p style={{ marginTop: '1rem', fontWeight: 600 }}>
                            TradeMaster Pro<br />
                            123 Builder Lane, Los Angeles, CA 90210<br />
                            hello@trademaster.com
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
