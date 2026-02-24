"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import { themeImages } from "@/app/data/themeImages";

export default function Parallax() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="ws-parallax"
      ref={ref}
      style={{ backgroundImage: `url(${themeImages.parallax})` }}
    >
      <div className="overlay" />
      <div className="ws-container text-center" style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>Are you looking for a quiet place?</h1>
          <h6>Make you feel good is our priority.</h6>
          <Link href="/reservation" className="ws-btn-light">
            Book a table
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
