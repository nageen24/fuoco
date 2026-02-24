"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";

const testimonials = [
  {
    text: "This place is absolutely amazing — quality served with passion. Very much enjoyed this place: great food, great staff.",
    author: "Sarah Ahmed",
    role: "Regular Guest",
  },
  {
    text: "The food and service were simply brilliant and the occasion will live long in all our memories. A truly refined experience.",
    author: "Omar Malik",
    role: "Food Critic",
  },
  {
    text: "Beautiful surroundings, exceptional food and efficient service. A wonderful place to celebrate a special occasion.",
    author: "Fatima Khan",
    role: "Loyal Customer",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  return (
    <section id="ws-testimonials" ref={ref} className="section-py">
      <div className="ws-container-sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h6
            style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }}
            className="mb-3"
          >
            What They Say
          </h6>
          <div className="ws-separator-cream" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <svg className="mx-auto mb-6" width="28" height="22" viewBox="0 0 28 22" fill="#9E9FA5">
            <path d="M0 22V13.2C0 9.86667 0.8 6.86667 2.4 4.2C4 1.4 6.33333 0 9.4 0L10.6 2.2C8.6 2.86667 7 4.06667 5.8 5.8C4.6 7.4 4 9.2 4 11.2H8V22H0ZM16 22V13.2C16 9.86667 16.8 6.86667 18.4 4.2C20 1.4 22.3333 0 25.4 0L26.6 2.2C24.6 2.86667 23 4.06667 21.8 5.8C20.6 7.4 20 9.2 20 11.2H24V22H16Z" />
          </svg>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <p className="mb-8">
                {testimonials[active].text}
              </p>
              <cite>
                <span style={{ display: "block", marginBottom: 4 }}>
                  {testimonials[active].author}
                </span>
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "var(--muted-alt)", fontStyle: "normal" }}>
                  {testimonials[active].role}
                </span>
              </cite>
            </motion.blockquote>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="ws-btn-dark-sm"
              aria-label="Previous review"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="transition-all duration-300"
                  style={{
                    width: i === active ? "24px" : "8px",
                    height: "8px",
                    borderRadius: i === active ? "4px" : "50%",
                    background: i === active ? "var(--dark)" : "rgba(47,52,57,0.2)",
                  }}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="ws-btn-dark-sm"
              aria-label="Next review"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
