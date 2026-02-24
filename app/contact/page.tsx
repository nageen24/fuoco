"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import PageHeader from "@/app/components/shared/PageHeader";
import { themeImages } from "@/app/data/themeImages";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
  };

  return (
    <main style={{ paddingTop: "80px" }}>
      <PageHeader
        title="Contact Us"
        bgImage={themeImages.contactHeader}
      />

      {/* Section 1: Contact info cards */}
      <section className="section-py" style={{ background: "var(--white)" }}>
        <div className="ws-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }} className="mb-3">
              Get in Touch
            </h6>
            <div className="ws-separator-dark" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px" style={{ background: "var(--border)" }}>
            {[
              {
                title: "General Inquiries",
                line1: "hello@fuoco.pk",
                line2: "press@fuoco.pk",
                href1: "mailto:hello@fuoco.pk",
                href2: "mailto:press@fuoco.pk",
              },
              {
                title: "Call Us",
                line1: "+92 305 210 1111",
                line2: "Mon–Sun · 12PM – 11PM",
                href1: "tel:+923052101111",
                href2: null,
              },
              {
                title: "Our Address",
                line1: "F-6 Markaz",
                line2: "Islamabad, Pakistan",
                href1: "https://maps.google.com/?q=Fuoco+F6+Islamabad",
                href2: null,
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-10"
                style={{ background: "var(--white)" }}
              >
                <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)" }} className="mb-5">
                  {item.title}
                </h6>
                <div className="ws-separator-dark mb-5" />
                {item.href1 ? (
                  <a href={item.href1} target={item.href1.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ fontFamily: "var(--font-serif)", fontSize: "20px", fontStyle: "italic", color: "var(--dark)", display: "block", marginBottom: "6px" }} className="hover:opacity-60 transition-opacity">
                    {item.line1}
                  </a>
                ) : (
                  <p style={{ fontFamily: "var(--font-serif)", fontSize: "20px", fontStyle: "italic", color: "var(--dark)", marginBottom: "6px" }}>{item.line1}</p>
                )}
                {item.href2 ? (
                  <a href={item.href2} style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--muted)", display: "block" }} className="hover:opacity-60 transition-opacity">
                    {item.line2}
                  </a>
                ) : (
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--muted)" }}>{item.line2}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Map (left) + Form (right) */}
      <section className="section-py" style={{ background: "#f8f8f6" }}>
        <div className="ws-container">
          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* Left: Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }} className="mb-3">
                Visit us
              </h6>
              <div className="ws-separator-left mb-6" />
              <div style={{ position: "relative", paddingBottom: "75%", overflow: "hidden" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.8!2d73.0768!3d33.7305!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf5e373fa03d%3A0xa86d2a16fe813436!2sFuoco!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Fuoco restaurant location"
                />
              </div>
              <div className="mt-4">
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--dark)", fontWeight: 500 }}>Fuòco Restaurant</p>
                <p style={{ fontFamily: "var(--font-sans)", fontSize: "13px", color: "var(--muted)", marginTop: "4px" }}>F-6 Markaz, Islamabad, Pakistan</p>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }} className="mb-3">
                Leave us a message
              </h6>
              <div className="ws-separator-left mb-6" />

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                    <div className="w-14 h-14 border flex items-center justify-center mx-auto mb-6" style={{ borderColor: "var(--dark)" }}>
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--dark)">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "22px", fontStyle: "italic", color: "var(--dark)" }} className="mb-3">Message Sent</h3>
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--muted)" }}>
                      Thank you, {form.name.split(" ")[0]}! We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="ws-label">Your Name *</label>
                      <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Full name" className="ws-input" />
                    </div>
                    <div>
                      <label className="ws-label">Email Address *</label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" className="ws-input" />
                    </div>
                    <div>
                      <label className="ws-label">Your Message *</label>
                      <textarea name="message" required value={form.message} onChange={handleChange} rows={6} placeholder="How can we help you?" className="ws-input resize-none" />
                    </div>
                    <button type="submit" disabled={loading} className="ws-btn-dark" style={{ display: "block", width: "100%", textAlign: "center" }}>
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
