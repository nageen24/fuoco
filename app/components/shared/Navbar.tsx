"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Reservation", href: "/reservation" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navScrolled = scrolled || !isHome;

  return (
    <>
      {/* Top info bar */}
      <div
        className={`hidden md:block transition-all duration-300 ${
          navScrolled ? "opacity-0 pointer-events-none h-0 overflow-hidden" : "opacity-100"
        }`}
        style={{ background: "rgba(0,0,0,0.35)", position: "fixed", top: 0, left: 0, right: 0, zIndex: 1031 }}
      >
        <div className="ws-container flex items-center justify-between py-2">
          <a
            href="mailto:hello@fuoco.pk"
            className="text-white/70 hover:text-white transition-colors"
            style={{ fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "1px" }}
          >
            hello@fuoco.pk
          </a>
          <a
            href="tel:+923052101111"
            className="text-white/70 hover:text-white transition-colors"
            style={{ fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "1px" }}
          >
            T: +92 305 210 1111
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.header
        id="ws-header"
        initial={false}
        className={`transition-all duration-300 ${navScrolled ? "scrolled" : ""}`}
        style={{ top: navScrolled ? 0 : "40px" }}
      >
        <div className="ws-container">
          <div className="flex items-center justify-between py-5 md:py-6">

            {/* Left nav links (desktop) */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.slice(0, 2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${navScrolled ? "!text-[#212529]" : ""} ${
                    pathname === link.href ? "opacity-60" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Logo (center) */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-center z-10">
              <div className={`nav-logo ${navScrolled ? "!text-[#2f3439]" : ""}`}>
                Fuòco
              </div>
            </Link>

            {/* Right nav links (desktop) */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.slice(2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${navScrolled ? "!text-[#212529]" : ""} ${
                    pathname === link.href ? "opacity-60" : ""
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile: Logo only shown here, plus hamburger */}
            <div className="md:hidden flex items-center justify-between w-full">
              <button
                onClick={() => setMobileOpen(true)}
                className={`flex flex-col gap-[6px] ${navScrolled ? "" : ""}`}
                aria-label="Open menu"
              >
                <span className={`block w-6 h-px ${navScrolled ? "bg-[#212529]" : "bg-white"} transition-colors`} />
                <span className={`block w-6 h-px ${navScrolled ? "bg-[#212529]" : "bg-white"} transition-colors`} />
                <span className={`block w-6 h-px ${navScrolled ? "bg-[#212529]" : "bg-white"} transition-colors`} />
              </button>

              <Link href="/" className="absolute left-1/2 -translate-x-1/2 text-center">
                <div className={`nav-logo text-lg ${navScrolled ? "!text-[#2f3439]" : ""}`}>Fuòco</div>
              </Link>

              <Link
                href="/reservation"
                className={`nav-link text-[11px] ${navScrolled ? "!text-[#212529]" : ""}`}
              >
                Reserve
              </Link>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 w-4/5 max-w-xs bg-white z-[9999] flex flex-col p-8 shadow-2xl"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="self-end mb-8 text-[#9D9996] hover:text-[#2f3439] transition-colors"
            >
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="font-serif text-2xl text-[#2f3439] tracking-wider mb-1" style={{ fontFamily: "var(--font-script)" }}>Fuòco</div>
            <div className="h-px w-10 bg-[#2f3439] mb-8" />
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-sans text-sm font-medium tracking-widest uppercase text-[#2f3439] hover:opacity-60 transition-opacity"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto pt-8 border-t border-[#dddddd]">
              <p className="text-xs text-[#9D9996] tracking-wider mb-2" style={{ fontFamily: "var(--font-sans)" }}>
                T: +92 305 210 1111
              </p>
              <p className="text-xs text-[#9D9996] tracking-wider" style={{ fontFamily: "var(--font-sans)" }}>
                F-6 Islamabad
              </p>
            </div>
          </motion.div>
        )}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[9998]"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
