"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_LINKS = ["Overview", "Technology", "Noise Cancelling", "Specs", "Buy"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-out ${
        scrolled
          ? "bg-[rgba(5,5,5,0.82)] backdrop-blur-2xl border-b border-white/[0.05]"
          : "bg-transparent"
      }`}
    >
      <div
        className="mx-auto flex items-center justify-between"
        style={{
          maxWidth: "1280px",
          padding: "0 1.5rem",
          height: "48px",
        }}
      >
        {/* Logo */}
        <motion.a
          href="#"
          whileHover={{ opacity: 0.75 }}
          className="text-white/90 font-semibold text-sm tracking-tight select-none transition-opacity duration-200"
        >
          WH‑1000XM6
        </motion.a>

        {/* Center navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="relative text-white/55 text-[13px] font-medium tracking-[-0.01em] hover:text-white/90 transition-colors duration-200 group"
            >
              {link}
              <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-to-r from-[#0050FF] to-[#00D6FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left" />
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="hidden md:flex items-center px-4 py-2 rounded-full text-white text-[13px] font-semibold tracking-tight transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, #0050FF 0%, #00D6FF 100%)",
            boxShadow: "0 0 20px rgba(0,80,255,0.35), inset 0 1px 0 rgba(255,255,255,0.15)",
          }}
        >
          Experience WH‑1000XM6
        </motion.button>

        {/* Mobile menu icon */}
        <button className="md:hidden flex flex-col gap-[5px] p-2">
          <span className="w-5 h-px bg-white/60" />
          <span className="w-5 h-px bg-white/60" />
          <span className="w-3 h-px bg-white/60" />
        </button>
      </div>
    </motion.nav>
  );
}
