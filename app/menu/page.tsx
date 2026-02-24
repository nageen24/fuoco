"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import PageHeader from "@/app/components/shared/PageHeader";
import { menuSections } from "@/app/data/menu";
import { themeImages } from "@/app/data/themeImages";

const sectionGalleries: Record<string, [string, string]> = {
  antipasti: [themeImages.menuGalleryAntipasti1, themeImages.menuGalleryAntipasti2],
  pasta:     [themeImages.menuGalleryPasta1,     themeImages.menuGalleryPasta2],
  secondi:   [themeImages.menuGallerySecondi1,   themeImages.menuGallerySecondi2],
  dolci:     [themeImages.menuGalleryDolci1,     themeImages.menuGalleryDolci2],
};

function MenuGallery({ images }: { images: [string, string] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "16px",
        height: "clamp(220px, 30vw, 420px)",
        padding: "16px 0",
      }}
    >
      {images.map((img, i) => (
        <motion.div
          key={i}
          style={{ overflow: "hidden", position: "relative" }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.15 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function MenuSectionBlock({ section, index }: { section: typeof menuSections[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = index % 2 === 0;
  const gallery = sectionGalleries[section.id];

  return (
    <div ref={ref} id={section.id}>
      <div style={{ background: isEven ? "var(--white)" : "#f8f8f6" }} className="section-py">
        <div className="ws-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.4rem,3vw,2.1rem)",
                fontStyle: "italic",
                letterSpacing: "2px",
                fontWeight: 400,
                color: "var(--dark)",
              }}
            >
              {section.title}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginTop: "6px",
              }}
            >
              {section.hours}
            </p>
            <div className="ws-separator-dark mt-8" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-0">
            {section.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                style={{
                  borderBottom: "1px solid var(--border)",
                  padding: "20px 0",
                }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(0.9rem,1.5vw,1.05rem)", color: "var(--dark)", fontWeight: 400, letterSpacing: "0.3px" }}>
                    {item.name}
                  </div>
                  <div style={{ flexShrink: 0, fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "var(--dark)", fontWeight: 500, letterSpacing: "0.5px" }}>
                    Rs {item.price}
                  </div>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "12px",
                    color: "var(--muted)",
                    marginTop: "5px",
                    lineHeight: 1.6,
                  }}
                >
                  {item.description}
                </p>
                {item.tag && (
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "6px",
                      fontFamily: "var(--font-sans)",
                      fontSize: "9px",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      color: "var(--white)",
                      background: "var(--dark)",
                      padding: "2px 8px",
                    }}
                  >
                    {item.tag}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {gallery && (
        <div className="ws-container">
          <MenuGallery images={gallery} />
        </div>
      )}
    </div>
  );
}

export default function MenuPage() {
  return (
    <main style={{ paddingTop: "80px" }}>
      <PageHeader title="Menu" bgImage={themeImages.menuHeader} />

      {/* Sticky section nav */}
      <div style={{ background: "var(--dark)", position: "sticky", top: "0px", zIndex: 100 }}>
        <div className="ws-container">
          <div className="flex items-center justify-center gap-1 py-3 overflow-x-auto">
            {menuSections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="px-5 py-2.5 whitespace-nowrap hover:bg-white/10 transition-colors"
                style={{ fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--white)" }}
              >
                {section.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {menuSections.map((section, i) => (
        <MenuSectionBlock key={section.id} section={section} index={i} />
      ))}
    </main>
  );
}
