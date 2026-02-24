"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="ws-about" ref={ref} className="section-py" style={{ background: "var(--white)" }}>
      <div className="ws-container-sm text-center" id="ws-about-home">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="about-eyebrow mb-4">About Restaurant</p>
          <div className="ws-separator-dark mb-8" />

          <p className="about-quote mb-10 max-w-2xl mx-auto">
            Food, in the end, in our own tradition, is something holy. It&apos;s not about
            nutrients and calories. It&apos;s about sharing. It&apos;s about honesty.
            It&apos;s about identity.
          </p>

          <Link href="/about" className="ws-btn-dark">
            Read More
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
