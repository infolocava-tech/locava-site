'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from '../trademaster.module.css';

const Icons = {
    Phone: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    Mail: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
    MapPin: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
};

export default function ContactPage() {
    const [formStatus, setFormStatus] = React.useState('idle');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('submitting');

        const formData = new FormData(e.target);

        try {
            await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString(),
            });
            setFormStatus('success');
            e.target.reset();
        } catch (error) {
            console.error('Submission error:', error);
            setFormStatus('error');
        }
    };

    return (
        <div className={styles.pageContainer}>
            <div className={styles.wrapper}>
                <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>

                    {/* Contact Info */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <h1 className={styles.headingDisplay} style={{ fontSize: '3.5rem' }}>Let's Build Something Great.</h1>
                        <p className={styles.textLarge} style={{ margin: '2rem 0' }}>
                            Ready to start your project? We offer free consultations and detailed quotes. Reach out to us today.
                        </p>

                        <div className={styles.flexCol} style={{ gap: '2rem', marginTop: '3rem' }}>
                            <div className={styles.flex} style={{ gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', background: 'var(--tm-bg)', borderRadius: '50%', color: 'var(--tm-primary)' }}><Icons.Phone /></div>
                                <div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--tm-text-muted)' }}>Call Us 24/7</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>(555) 123-4567</div>
                                </div>
                            </div>

                            <div className={styles.flex} style={{ gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', background: 'var(--tm-bg)', borderRadius: '50%', color: 'var(--tm-primary)' }}><Icons.Mail /></div>
                                <div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--tm-text-muted)' }}>Email Us</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>hello@trademaster.com</div>
                                </div>
                            </div>

                            <div className={styles.flex} style={{ gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ padding: '1rem', background: 'var(--tm-bg)', borderRadius: '50%', color: 'var(--tm-primary)' }}><Icons.MapPin /></div>
                                <div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--tm-text-muted)' }}>Visit HQ</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>123 Builder Lane, CA</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className={`${styles.glass} ${styles.bentoItem}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem' }}>Send a Message</h3>

                        {formStatus === 'success' ? (
                            <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(var(--tm-primary-rgb), 0.1)', borderRadius: '1rem' }}>
                                <h4 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Message Sent!</h4>
                                <p>We'll get back to you shortly.</p>
                                <button
                                    onClick={() => setFormStatus('idle')}
                                    className={styles.btnPrimary}
                                    style={{ marginTop: '1.5rem' }}
                                >
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form
                                className={styles.flexCol}
                                style={{ gap: '1.5rem' }}
                                name="contact-trademaster"
                                method="POST"
                                data-netlify="true"
                                onSubmit={handleSubmit}
                            >
                                <input type="hidden" name="form-name" value="contact-trademaster" />

                                <div className={styles.flex} style={{ gap: '1rem' }}>
                                    <input name="firstName" type="text" placeholder="First Name" className={styles.btnGlass} style={{ textAlign: 'left', background: 'white', width: '100%' }} required />
                                    <input name="lastName" type="text" placeholder="Last Name" className={styles.btnGlass} style={{ textAlign: 'left', background: 'white', width: '100%' }} required />
                                </div>
                                <input name="email" type="email" placeholder="Email Address" className={styles.btnGlass} style={{ textAlign: 'left', background: 'white', width: '100%' }} required />
                                <select name="service" className={styles.btnGlass} style={{ textAlign: 'left', background: 'white', width: '100%', appearance: 'none' }} required>
                                    <option value="">Select Service Interest</option>
                                    <option value="HVAC">HVAC & Climate</option>
                                    <option value="Construction">Construction & Remodel</option>
                                    <option value="Landscaping">Landscaping & Outdoor</option>
                                </select>
                                <textarea name="message" placeholder="Tell us about your project..." rows={6} className={styles.btnGlass} style={{ textAlign: 'left', background: 'white', width: '100%', borderRadius: '1rem', resize: 'none' }} required />
                                <button
                                    type="submit"
                                    className={styles.btnPrimary}
                                    style={{ justifyContent: 'center', marginTop: '1rem' }}
                                    disabled={formStatus === 'submitting'}
                                >
                                    {formStatus === 'submitting' ? 'Sending...' : 'Send Request'}
                                </button>
                            </form>
                        )}
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
