"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import PageHeader from "@/app/components/shared/PageHeader";
import { themeImages } from "@/app/data/themeImages";

function FadeIn({ children, delay = 0, direction = "up" }: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const initial =
    direction === "left"  ? { opacity: 0, x: -40 } :
    direction === "right" ? { opacity: 0, x: 40 }  :
                            { opacity: 0, y: 24 };
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main style={{ paddingTop: "80px" }}>

      {/* Header */}
      <PageHeader title="About Us" bgImage={themeImages.aboutHeader} />

      {/* Section 1: Text (left) + Image (right) */}
      <section className="section-py" style={{ background: "var(--white)" }}>
        <div className="ws-container">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <FadeIn direction="left">
              <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }} className="mb-3">
                Since 2024
              </h6>
              <div className="ws-separator-left mb-8" />
              <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.1rem,2.5vw,1.5rem)", fontStyle: "italic", color: "var(--dark)", lineHeight: 1.7, letterSpacing: "0.5px" }} className="mb-6">
                &ldquo;Fuòco — meaning &apos;fire&apos; in Italian — is where passion, precision, and the finest Italian ingredients converge.&rdquo;
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8, letterSpacing: "0.3px" }} className="mb-6">
                Located in the heart of F-6 Islamabad, Fuòco is a modern European restaurant
                that celebrates Italian culinary tradition through innovation and meticulous craft.
                Our pasta is handmade daily with Italian Tipo 00 and durum semola flour.
                Our cheeses are crafted in-house. Our produce is hydroponic, grown for our kitchen.
              </p>
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8, letterSpacing: "0.3px" }} className="mb-8">
                Paying homage to traditional Italian ingredients, viewed through a lens of
                innovation, tradition, and curiosity — every plate reflects our highest attention.
              </p>
              <Link href="/reservation" className="ws-btn-dark">
                Book a Table
              </Link>
            </FadeIn>

            <FadeIn direction="right" delay={0.2}>
              <div style={{ position: "relative", overflow: "hidden", height: "clamp(380px, 50vw, 560px)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={themeImages.aboutSince2024}
                  alt="Fuoco kitchen moment"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Section 2: 3-image grid */}
      <section className="section-py" style={{ background: "#f8f8f6" }}>
        <div className="ws-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { img: themeImages.aboutGrid1, label: "The Kitchen" },
              { img: themeImages.aboutGrid2, label: "Our Craft" },
              { img: themeImages.aboutGrid3, label: "The Ingredients" },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={i * 0.1}>
                <div style={{ position: "relative", overflow: "hidden", height: "clamp(260px, 28vw, 380px)" }} className="group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.img}
                    alt={item.label}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                    className="group-hover:scale-105"
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px", background: "linear-gradient(0deg, rgba(0,0,0,0.5) 0%, transparent 100%)" }}>
                    <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--white)" }}>
                      {item.label}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Image (left) + What Matters (right) */}
      <section className="section-py" style={{ background: "var(--white)" }}>
        <div className="ws-container">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <FadeIn direction="left">
              <div style={{ position: "relative", overflow: "hidden", height: "clamp(360px, 45vw, 520px)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={themeImages.aboutWhatMatters}
                  alt="Precision at Fuoco"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.15}>
              <h6 style={{ fontFamily: "var(--font-sans)", fontSize: "13px", letterSpacing: "3px", textTransform: "uppercase", color: "var(--dark)" }} className="mb-3">
                What Matters to Us
              </h6>
              <div className="ws-separator-left mb-8" />
              <div className="space-y-6">
                {[
                  { title: "Craftsmanship", text: "From hydroponic greens grown for our kitchen to hand-made pasta crafted daily — we care about every ingredient." },
                  { title: "Provenance",    text: "We source the finest Italian ingredients — Tipo 00 flour, aged Parmigiano, Osietra caviar — and let them speak." },
                  { title: "Hospitality",   text: "Every visit to Fuòco should feel personal. We pay attention to every detail so your evening is seamless and memorable." },
                ].map((item) => (
                  <div key={item.title}>
                    <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "20px", fontStyle: "italic", color: "var(--dark)", letterSpacing: "0.5px", marginBottom: "8px" }}>
                      {item.title}
                    </h4>
                    <p style={{ fontFamily: "var(--font-sans)", fontSize: "14px", color: "var(--muted)", lineHeight: 1.8 }}>
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Single full-width bottom image */}
      <div style={{ height: "clamp(220px, 30vw, 400px)", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={themeImages.aboutBottom}
          alt="Fuoco dessert"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
        />
      </div>

      {/* Pull Quote — white bg, Pinyon Script */}
      <section className="section-py" style={{ background: "var(--white)" }}>
        <div className="ws-container-sm text-center">
          <FadeIn>
            <svg className="mx-auto mb-8" width="28" height="22" viewBox="0 0 28 22" fill="#9E9FA5">
              <path d="M0 22V13.2C0 9.86667 0.8 6.86667 2.4 4.2C4 1.4 6.33333 0 9.4 0L10.6 2.2C8.6 2.86667 7 4.06667 5.8 5.8C4.6 7.4 4 9.2 4 11.2H8V22H0ZM16 22V13.2C16 9.86667 16.8 6.86667 18.4 4.2C20 1.4 22.3333 0 25.4 0L26.6 2.2C24.6 2.86667 23 4.06667 21.8 5.8C20.6 7.4 20 9.2 20 11.2H24V22H16Z" />
            </svg>

            <p className="about-pullquote mb-8 max-w-2xl mx-auto">
              Every plate is a canvas — the food we make is an expression of who we are and where we come from.
            </p>

            <div className="ws-separator-dark mb-6" />

            <div style={{ fontFamily: "var(--font-sans)", fontSize: "14px", fontWeight: 500, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--dark)" }}>
              Executive Chef
            </div>
            <div style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "var(--muted)", letterSpacing: "1px", marginTop: "4px" }}>
              Restaurant Manager · Fuòco Islamabad
            </div>
          </FadeIn>
        </div>
      </section>

    </main>
  );
}
