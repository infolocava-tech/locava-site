'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import styles from '../trademaster.module.css';

const STEPS = [
    { id: 1, label: 'Service' },
    { id: 2, label: 'Details' },
    { id: 3, label: 'Schedule' },
    { id: 4, label: 'Contact' },
];

const SERVICES = [
    { id: 'hvac', label: 'HVAC & Cooling', icon: '❄️' },
    { id: 'construction', label: 'Construction', icon: '🏗️' },
    { id: 'landscaping', label: 'Landscaping', icon: '🌿' },
    { id: 'plumbing', label: 'Plumbing', icon: '💧' },
    { id: 'electrical', label: 'Electrical', icon: '⚡' },
    { id: 'other', label: 'Other', icon: '🔧' },
];

export default function BookingPage() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        service: '',
        projectType: '',
        urgency: 'normal',
        date: '',
        name: '',
        email: '',
        phone: '',
        notes: ''
    });

    const nextStep = () => setStep(s => Math.min(s + 1, 4));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const updateData = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleBookingSubmit = async () => {
        try {
            const submissionData = new FormData();
            submissionData.append('form-name', 'booking-trademaster');
            Object.keys(formData).forEach(key => {
                submissionData.append(key, formData[key]);
            });

            await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(submissionData).toString(),
            });

            alert('Booking Submitted Successfully!');
            // Reset or redirect logic here
            setStep(1);
            setFormData({
                service: '',
                projectType: '',
                urgency: 'normal',
                date: '',
                name: '',
                email: '',
                phone: '',
                notes: ''
            });
        } catch (error) {
            console.error('Booking submission error:', error);
            alert('Something went wrong. Please try again.');
        }
    };

    return (
        <div className={styles.pageContainer}>
            {/* Hidden Netlify Form for Build Bots */}
            <form name="booking-trademaster" data-netlify="true" hidden>
                <input type="hidden" name="form-name" value="booking-trademaster" />
                <input type="text" name="service" />
                <input type="text" name="projectType" />
                <input type="text" name="urgency" />
                <input type="text" name="date" />
                <input type="text" name="name" />
                <input type="email" name="email" />
                <input type="tel" name="phone" />
                <textarea name="notes"></textarea>
            </form>

            <div className={styles.wrapper}>
                <div className={styles.pageHeader}>
                    <h1 className={styles.headingDisplay}>Book a Service</h1>
                    <p className={styles.textLarge}>Tell us about your project and we'll get it sorted.</p>
                </div>

                {/* Progress Bar */}
                <div style={{ maxWidth: '600px', margin: '0 auto 4rem', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 10 }}>
                        {STEPS.map((s) => (
                            <div key={s.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{
                                    width: 40, height: 40, borderRadius: '50%',
                                    background: step >= s.id ? 'var(--tm-primary)' : 'var(--tm-bg)',
                                    border: `2px solid ${step >= s.id ? 'var(--tm-primary)' : 'var(--tm-border)'}`,
                                    color: step >= s.id ? 'white' : 'var(--tm-text-muted)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
                                    transition: 'all 0.3s ease'
                                }}>
                                    {s.id}
                                </div>
                                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: step >= s.id ? 'var(--tm-text)' : 'var(--tm-text-muted)' }}>{s.label}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ position: 'absolute', top: 20, left: 0, width: '100%', height: 2, background: 'var(--tm-border)', zIndex: 0 }}>
                        <div style={{ height: '100%', background: 'var(--tm-primary)', width: `${((step - 1) / 3) * 100}%`, transition: 'width 0.3s ease' }} />
                    </div>
                </div>

                {/* Wizard Content */}
                <div className={`${styles.glass} ${styles.bentoItem}`} style={{ maxWidth: '800px', margin: '0 auto', minHeight: '400px' }}>
                    <AnimatePresence mode="wait">

                        {/* STEP 1: SERVICE SELECTION */}
                        {step === 1 && (
                            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h3 className={styles.headingSection}>What do you need help with?</h3>
                                <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                                    {SERVICES.map((s) => (
                                        <button
                                            key={s.id}
                                            onClick={() => { updateData('service', s.id); nextStep(); }}
                                            className={styles.btnGlass}
                                            style={{
                                                flexDirection: 'column', padding: '2rem', gap: '1rem', height: '100%',
                                                background: formData.service === s.id ? 'rgba(var(--tm-primary-rgb), 0.1)' : 'rgba(255,255,255,0.5)',
                                                borderColor: formData.service === s.id ? 'var(--tm-primary)' : 'transparent'
                                            }}
                                        >
                                            <span style={{ fontSize: '2rem' }}>{s.icon}</span>
                                            <span>{s.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 2: DETAILS */}
                        {step === 2 && (
                            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h3 className={styles.headingSection}>Project Details</h3>
                                <div className={styles.flexCol} style={{ gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Project Type</label>
                                        <select
                                            className={styles.btnGlass}
                                            style={{ width: '100%', textAlign: 'left', background: 'white' }}
                                            value={formData.projectType}
                                            onChange={(e) => updateData('projectType', e.target.value)}
                                        >
                                            <option value="">Select Type...</option>
                                            <option value="install">New Installation</option>
                                            <option value="repair">Repair / Fix</option>
                                            <option value="maintenance">Maintenance</option>
                                            <option value="consultation">Consultation</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Urgency</label>
                                        <div className={styles.flex} style={{ gap: '1rem' }}>
                                            {['Low', 'Normal', 'High', 'Emergency'].map((u) => (
                                                <button
                                                    key={u}
                                                    onClick={() => updateData('urgency', u.toLowerCase())}
                                                    className={styles.btnGlass}
                                                    style={{
                                                        flex: 1,
                                                        background: formData.urgency === u.toLowerCase() ? 'var(--tm-primary)' : 'transparent',
                                                        color: formData.urgency === u.toLowerCase() ? 'white' : 'var(--tm-text)',
                                                        borderColor: formData.urgency === u.toLowerCase() ? 'var(--tm-primary)' : 'var(--tm-border)'
                                                    }}
                                                >
                                                    {u}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Additional Notes</label>
                                        <textarea
                                            className={styles.btnGlass}
                                            style={{ width: '100%', textAlign: 'left', background: 'white', borderRadius: '1rem', resize: 'none' }}
                                            rows={4}
                                            value={formData.notes}
                                            onChange={(e) => updateData('notes', e.target.value)}
                                            placeholder="Describe your issue or project..."
                                        />
                                    </div>
                                    <div className={styles.flexBetween}>
                                        <button onClick={prevStep} className={styles.btnGlass}>Back</button>
                                        <button onClick={nextStep} className={styles.btnPrimary}>Next Step</button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 3: SCHEDULE */}
                        {step === 3 && (
                            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h3 className={styles.headingSection}>Preferred Schedule</h3>
                                <p className={styles.textLarge} style={{ marginBottom: '2rem' }}>When would you like us to come by?</p>
                                <div className={styles.grid} style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                                        <button
                                            key={day}
                                            className={styles.btnGlass}
                                            style={{
                                                flexDirection: 'column', padding: '1.5rem',
                                                background: i === 2 ? 'var(--tm-primary)' : 'white', // Mock selection
                                                color: i === 2 ? 'white' : 'var(--tm-text)'
                                            }}
                                        >
                                            <span style={{ fontWeight: 700 }}>{day}</span>
                                            <span style={{ fontSize: '0.875rem' }}>Dec {10 + i}</span>
                                        </button>
                                    ))}
                                </div>
                                <div className={styles.flexBetween}>
                                    <button onClick={prevStep} className={styles.btnGlass}>Back</button>
                                    <button onClick={nextStep} className={styles.btnPrimary}>Next Step</button>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 4: CONTACT */}
                        {step === 4 && (
                            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                <h3 className={styles.headingSection}>Final Details</h3>
                                <div className={styles.flexCol} style={{ gap: '1.5rem' }}>
                                    <div className={styles.flex} style={{ gap: '1rem' }}>
                                        <input
                                            type="text" placeholder="First Name" className={styles.btnGlass}
                                            style={{ width: '100%', textAlign: 'left', background: 'white' }}
                                            value={formData.name} onChange={(e) => updateData('name', e.target.value)}
                                        />
                                        <input
                                            type="text" placeholder="Last Name" className={styles.btnGlass}
                                            style={{ width: '100%', textAlign: 'left', background: 'white' }}
                                        />
                                    </div>
                                    <input
                                        type="email" placeholder="Email Address" className={styles.btnGlass}
                                        style={{ width: '100%', textAlign: 'left', background: 'white' }}
                                        value={formData.email} onChange={(e) => updateData('email', e.target.value)}
                                    />
                                    <input
                                        type="tel" placeholder="Phone Number" className={styles.btnGlass}
                                        style={{ width: '100%', textAlign: 'left', background: 'white' }}
                                        value={formData.phone} onChange={(e) => updateData('phone', e.target.value)}
                                    />

                                    <div style={{ padding: '1.5rem', background: 'rgba(var(--tm-primary-rgb), 0.1)', borderRadius: '1rem', marginTop: '1rem' }}>
                                        <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Summary</h4>
                                        <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>
                                            Service: <strong>{SERVICES.find(s => s.id === formData.service)?.label || 'Not Selected'}</strong><br />
                                            Urgency: <span style={{ textTransform: 'capitalize' }}>{formData.urgency}</span>
                                        </p>
                                    </div>

                                    <div className={styles.flexBetween}>
                                        <button onClick={prevStep} className={styles.btnGlass}>Back</button>
                                        <button onClick={handleBookingSubmit} className={styles.btnPrimary}>Confirm Booking</button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
