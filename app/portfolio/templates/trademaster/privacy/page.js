'use client';

import React from 'react';
import styles from '../trademaster.module.css';

export default function PrivacyPage() {
    return (
        <div className={styles.pageContainer}>
            <div className={styles.wrapper}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.headingDisplay}>Privacy Policy</h1>
                    <p className={styles.textLarge}>Last Updated: December 3, 2024</p>
                </div>

                <div className={`${styles.glass} ${styles.section}`} style={{ padding: '3rem', borderRadius: '1rem', marginTop: '2rem' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
                        <p style={{ marginBottom: '2rem' }}>
                            At TradeMaster Pro ("we," "us," or "our"), we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                        </p>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>1. Information We Collect</h3>
                        <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
                        <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', margin: '1rem 0' }}>
                            <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, phone number, and project details, that you voluntarily give to us when you request a quote.</li>
                            <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, and your operating system.</li>
                        </ul>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>2. Use of Your Information</h3>
                        <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
                        <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', margin: '1rem 0' }}>
                            <li>Generate accurate project estimates and quotes.</li>
                            <li>Schedule consultations and service appointments.</li>
                            <li>Send you a confirmation email or project updates.</li>
                            <li>Improve our website and service offerings.</li>
                        </ul>

                        <h3 className={styles.headingSection} style={{ fontSize: '1.5rem', marginTop: '2rem' }}>3. Contact Us</h3>
                        <p>If you have questions or comments about this Privacy Policy, please contact us at:</p>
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
