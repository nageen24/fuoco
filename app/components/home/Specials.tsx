"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import { themeImages } from "@/app/data/themeImages";

const specials = [
  { name: "Pasta Carbonara", href: "/menu", image: themeImages.special1 },
  { name: "Red Dessert",     href: "/menu", image: themeImages.special2 },
  { name: "Fusilli",        href: "/menu", image: themeImages.special3 },
];

export default function Specials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="ws-specials-white" ref={ref} className="section-py">
      <div className="ws-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="specials-eyebrow mb-3">Our Specials</p>
          <div className="ws-separator-dark mb-6" />
          <p className="specials-desc max-w-lg mx-auto">
            Good food starts with good ingredients. We only bring you the best.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <Link href={item.href}>
                <div className="specials-card" style={{ height: "clamp(360px, 40vw, 480px)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} />
                  <div className="caption">
                    <h3>{item.name}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
