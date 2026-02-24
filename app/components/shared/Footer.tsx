"use client";

import Link from "next/link";
import { useState } from "react";

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const labelStyle = {
  fontFamily: "var(--font-sans)",
  fontSize: "10px",
  letterSpacing: "1.5px",
  textTransform: "uppercase" as const,
  color: "var(--muted-alt)",
  marginBottom: "2px",
};

const valueStyle = {
  fontFamily: "var(--font-sans)",
  fontSize: "13px",
  color: "var(--muted)",
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  return (
    <footer id="ws-footer">

      {/* ── Main content ─────────────────────────────────────────── */}
      <div className="ws-container py-16 md:py-20">

        {/*
          GRID:
          • mobile  → 1 column, stacked
          • tablet  → 2 columns
          • desktop → 3 columns
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">

          {/* ── Col 1 — Contact ─────────────────────────────────── */}
          <div>
            <p className="footer-title">Contact</p>
            <div className="footer-divider" />
            <ul className="space-y-4 list-none p-0 m-0">
              {[
                { label: "Address", value: "F-6 Markaz, Islamabad",    href: null },
                { label: "Phone",   value: "+92 305 210 1111",          href: "tel:+923052101111" },
                { label: "Email",   value: "hello@fuoco.pk",            href: "mailto:hello@fuoco.pk" },
                { label: "Hours",   value: "Tue–Sun · Lunch & Dinner",  href: null },
              ].map(({ label, value, href }) => (
                <li key={label}>
                  <span style={labelStyle} className="block">{label}</span>
                  {href ? (
                    <a href={href} style={valueStyle} className="hover:text-[var(--dark)] transition-colors">
                      {value}
                    </a>
                  ) : (
                    <span style={valueStyle}>{value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 2 — Brand ───────────────────────────────────── */}
          <div className="flex flex-col items-center text-center">
            <span style={{ fontFamily: "var(--font-script)", fontSize: "clamp(2rem,6vw,2.8rem)", color: "var(--dark)", lineHeight: 1.1 }}>
              Fuòco
            </span>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "11px", letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--muted)", marginTop: "8px" }}>
              Modern European Restaurant
            </p>
            <div className="w-10 h-px bg-[rgba(47,52,57,0.2)] mt-4 mb-5" />
            <div className="flex flex-wrap justify-center gap-5">
              {[
                { label: "Menu",    href: "/menu" },
                { label: "Reserve", href: "/reservation" },
                { label: "About",   href: "/about" },
              ].map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  style={{ fontFamily: "var(--font-sans)", fontSize: "11px", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--muted)" }}
                  className="hover:text-[var(--dark)] transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Col 3 — Newsletter + Social ─────────────────────── */}
          {/* On sm (2-col), this spans full width so it doesn't sit alone */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="footer-title">Newsletter</p>
            <div className="footer-divider" />
            <p className="text-sm mb-4" style={valueStyle}>
              Stay updated with seasonal menus and special events.
            </p>

            {subbed ? (
              <p className="text-sm" style={{ color: "var(--dark)", fontFamily: "var(--font-sans)" }}>
                Thank you for subscribing!
              </p>
            ) : (
              <div className="flex max-w-xs">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 min-w-0 border text-sm px-3 py-2.5 outline-none"
                  style={{
                    borderColor: "rgba(47,52,57,0.2)",
                    fontFamily: "var(--font-sans)",
                    color: "var(--dark)",
                    background: "transparent",
                  }}
                />
                <button
                  onClick={() => email && setSubbed(true)}
                  className="shrink-0 px-4 py-2.5 text-sm"
                  style={{ background: "var(--dark)", color: "var(--white)", fontFamily: "var(--font-sans)" }}
                >
                  →
                </button>
              </div>
            )}

            <div className="mt-6">
              <span style={{ ...labelStyle, display: "block", marginBottom: "10px" }}>Social</span>
              <a
                href="https://www.instagram.com/fuoco.restaurants/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
                style={valueStyle}
              >
                <InstagramIcon />
                @fuoco.restaurants
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────────── */}
      <div className="footer-bottom ws-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p style={valueStyle}>© {new Date().getFullYear()} Fuòco. All rights reserved.</p>
          <p style={valueStyle}>Modern European · F-6 Islamabad</p>
        </div>
      </div>

    </footer>
  );
}
