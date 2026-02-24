"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import { themeImages } from "@/app/data/themeImages";

const categories = [
  { name: "Antipasti", href: "/menu#antipasti", image: themeImages.catAntipasti },
  { name: "Pasta",     href: "/menu#pasta",     image: themeImages.catPasta },
  { name: "Secondi",   href: "/menu#secondi",   image: themeImages.catSecondi },
  { name: "Dolci",     href: "/menu#dolci",     image: themeImages.catDolci },
  { name: "Crudo",     href: "/menu#antipasti", image: themeImages.catCrudo },
];

export default function MenuCategories() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} style={{ background: "var(--white)" }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="menu-collage"
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "4px" }}>
          {categories.slice(0, 3).map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link href={cat.href}>
                <div className="item" style={{ height: "clamp(220px, 28vw, 400px)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat.image} alt={cat.name} />
                  <div className="overlay" />
                  <div className="caption">
                    <h3>{cat.name}</h3>
                    <div className="mt-2 w-6 h-px bg-white" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "4px" }}>
          {categories.slice(3, 5).map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: (i + 3) * 0.1 }}
            >
              <Link href={cat.href}>
                <div className="item" style={{ height: "clamp(180px, 22vw, 300px)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat.image} alt={cat.name} />
                  <div className="overlay" />
                  <div className="caption">
                    <h3>{cat.name}</h3>
                    <div className="mt-2 w-6 h-px bg-white" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
