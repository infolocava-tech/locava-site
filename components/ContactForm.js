"use client";

import { useState } from "react";

export default function ContactForm() {
    const [formStatus, setFormStatus] = useState("idle"); // idle, submitting, success, error
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        setFormStatus("submitting");
        setErrorMessage("");

        const form = event.target;
        const formData = new FormData(form);

        try {
            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams(formData).toString(),
            });

            if (response.ok) {
                setFormStatus("success");
                form.reset();
            } else {
                throw new Error("Form submission failed");
            }
        } catch (error) {
            console.error("Submission error:", error);
            setFormStatus("error");
            setErrorMessage(
                "Sorry, your message couldn't be sent due to a technical issue. Please give us a call instead."
            );
        }
    };

    const resetForm = () => {
        setFormStatus("idle");
        setErrorMessage("");
    };

    if (formStatus === "success") {
        return (
            <div id="form-success" className="form-message form-message--success">
                <div className="form-message__icon">
                    <svg
                        width="64"
                        height="64"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                        <path
                            d="M8 12L11 15L16 9"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
                <h3 className="form-message__title">Thank you for reaching out!</h3>
                <p className="form-message__text">
                    Your message has been sent successfully. We'll get back to you within
                    one business day with a roadmap and pricing.
                </p>
                <button className="button button--secondary" onClick={resetForm}>
                    Send Another Message
                </button>
            </div>
        );
    }

    if (formStatus === "error") {
        return (
            <div id="form-error" className="form-message form-message--error">
                <div className="form-message__icon">
                    <svg
                        width="64"
                        height="64"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                        <path
                            d="M12 8V12M12 16H12.01"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>
                <h3 className="form-message__title">Oops! Something went wrong</h3>
                <p className="form-message__text">{errorMessage}</p>
                <a href="tel:+12369950243" className="form-message__phone">
                    (236) 995-0243
                </a>
                <button className="button button--secondary" onClick={resetForm}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <form
            id="contact-form"
            className="contact-form contact-form-redesign"
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
        >
            {/* Netlify form detection */}
            <input type="hidden" name="form-name" value="contact" />

            {/* Honeypot for spam protection */}
            <p style={{ display: "none" }} aria-hidden="true">
                <label>
                    Don't fill this out if you're human:{" "}
                    <input name="bot-field" tabIndex="-1" autoComplete="off" />
                </label>
            </p>

            <label htmlFor="name">
                Name
                <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Jane Smith"
                    required
                    aria-required="true"
                />
            </label>
            <label htmlFor="email">
                Email
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@company.ca"
                    required
                    aria-required="true"
                />
            </label>
            <label htmlFor="phone">
                Phone
                <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (236) 555-1234"
                    aria-label="Phone number (optional)"
                />
            </label>
            <label htmlFor="company">
                Company
                <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Company Name"
                    aria-label="Company name (optional)"
                />
            </label>
            <label htmlFor="budget">
                Budget range
                <select id="budget" name="budget" required aria-required="true" defaultValue="">
                    <option value="" disabled>
                        Select an option
                    </option>
                    <option value="under-1500">Under $1,500</option>
                    <option value="1500-2500">$1,500 – $2,500</option>
                    <option value="2500-4000">$2,500 – $4,000</option>
                    <option value="4000-plus">$4,000+</option>
                </select>
            </label>
            <label htmlFor="message">
                Project details
                <textarea
                    id="message"
                    name="message"
                    placeholder="Share goals, timeline, and must-have features."
                    required
                    aria-required="true"
                ></textarea>
            </label>
            <div className="cta-group">
                <button
                    className="button button--primary"
                    type="submit"
                    disabled={formStatus === "submitting"}
                    aria-label="Submit contact form to get free quote"
                >
                    {formStatus === "submitting" ? "Sending..." : "Get Free Quote"}
                </button>
            </div>
            <p
                className="contact-form__disclaimer"
                style={{ color: "rgba(255, 255, 255, 0.6)" }}
            >
                By submitting this form you agree to our privacy policy. We’ll only use
                your contact information to discuss project details and next steps.
            </p>
        </form>
    );
}
