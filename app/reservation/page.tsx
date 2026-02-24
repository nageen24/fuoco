"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import PageHeader from "@/app/components/shared/PageHeader";
import { themeImages } from "@/app/data/themeImages";

const timeSlots = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00",
];

const hours = [
  { day: "Tuesday – Friday", time: "12:00 PM – 3:00 PM  ·  7:00 PM – 11:00 PM" },
  { day: "Saturday – Sunday", time: "12:00 PM – 3:00 PM  ·  7:00 PM – 11:30 PM" },
  { day: "Ramadan Hours", time: "5:00 PM – 5:00 AM" },
  { day: "Monday", time: "Closed" },
];

export default function ReservationPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", time: "", guests: "2", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <main style={{ paddingTop: "80px" }}>
      <PageHeader
        title="Reservation"
        bgImage={themeImages.reservationHeader}
      />

      {/* Section 1: Choose a date — centered */}
      <section className="section-py" style={{ background: "var(--white)" }}>
        <div className="ws-container-sm text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }} className="mb-4">
              Choose a date
            </h6>
            <div className="ws-separator-dark mb-8" />
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1rem,2.5vw,1.4rem)", fontStyle: "italic", color: "var(--dark)", lineHeight: 1.7, maxWidth: "560px", margin: "0 auto 24px" }}>
              Whether it&apos;s an intimate dinner for two or a special celebration,
              we look forward to welcoming you at Fuòco.
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--muted)", lineHeight: 1.8 }}>
              Please submit the form below or call us directly at{" "}
              <a href="tel:+923052101111" style={{ color: "var(--dark)", fontWeight: 500 }}>+92 305 210 1111</a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Form (right) + Hours (left with bg image) */}
      <section className="section-py" style={{ background: "#f8f8f6" }}>
        <div className="ws-container">
          <div className="grid md:grid-cols-2 gap-10 overflow-hidden">

            {/* Left: Open Hours with bg image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col justify-center"
              style={{
                backgroundImage: `url(${themeImages.openHoursBg})`,
                backgroundSize: "cover", backgroundPosition: "center",
                minHeight: "500px",
              }}
            >
              {/* Overlay */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(20,18,14,0.68)" }} />

              {/* Content */}
              <div style={{ position: "relative", zIndex: 1, padding: "60px 50px" }}>
                <h5 style={{ fontFamily: "var(--font-serif)", fontSize: "26px", fontStyle: "italic", color: "var(--white)", letterSpacing: "1px", marginBottom: "8px" }}>
                  Open Hours
                </h5>
                <div className="ws-separator-light mb-8" />

                <div className="space-y-6">
                  {hours.map((h) => (
                    <div key={h.day}>
                      <div style={{ fontFamily: "var(--font-sans)", fontSize: "14px", fontWeight: 500, letterSpacing: "0.5px", color: "var(--white)" }}>
                        {h.day}
                      </div>
                      <div style={{ fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginTop: "4px" }}>
                        {h.time}
                      </div>
                    </div>
                  ))}
                </div>

                <a href="/contact" className="ws-btn-light inline-block" style={{ marginTop: "40px" }}>
                  Contact Us
                </a>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: "var(--white)", padding: "60px 50px" }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-14 h-14 border flex items-center justify-center mx-auto mb-6" style={{ borderColor: "var(--dark)" }}>
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--dark)">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "26px", fontStyle: "italic", color: "var(--dark)" }} className="mb-4">
                      Reservation Received
                    </h3>
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--muted)", lineHeight: 1.8 }}>
                      Thank you, {form.name.split(" ")[0]}. We will confirm your reservation shortly.
                      <br />Call us: <a href="tel:+923052101111" style={{ color: "var(--dark)" }}>+92 305 210 1111</a>
                    </p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                    <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }} className="mb-6">
                      Make a Reservation
                    </h6>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="ws-label">Full Name *</label>
                        <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" className="ws-input" />
                      </div>
                      <div>
                        <label className="ws-label">Phone *</label>
                        <input type="tel" name="phone" required value={form.phone} onChange={handleChange} placeholder="+92 3XX XXXXXXX" className="ws-input" />
                      </div>
                    </div>
                    <div>
                      <label className="ws-label">Email</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="ws-input" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="ws-label">Date *</label>
                        <input type="date" name="date" required value={form.date} onChange={handleChange} className="ws-input" style={{ colorScheme: "light" }} />
                      </div>
                      <div>
                        <label className="ws-label">Time *</label>
                        <select name="time" required value={form.time} onChange={handleChange} className="ws-input">
                          <option value="">Select time</option>
                          {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="ws-label">Number of Guests *</label>
                      <select name="guests" required value={form.guests} onChange={handleChange} className="ws-input">
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>)}
                        <option value="10+">10+ Guests</option>
                      </select>
                    </div>
                    <div>
                      <label className="ws-label">Special Requests</label>
                      <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Dietary requirements, allergies, special occasion..." className="ws-input resize-none" />
                    </div>
                    <button type="submit" disabled={loading} className="ws-btn-dark" style={{ display: "block", width: "100%", textAlign: "center" }}>
                      {loading ? "Sending..." : "Request Reservation"}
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
