"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const SPECS = [
  { category: "Audio", items: [
    { label: "Driver Unit", value: "40mm, dome type" },
    { label: "Frequency Response", value: "4 Hz – 40,000 Hz" },
    { label: "Sensitivity", value: "102 dB/mW" },
    { label: "Codec Support", value: "LDAC, AAC, SBC" },
  ]},
  { category: "Noise Cancelling", items: [
    { label: "Type", value: "Adaptive ANC" },
    { label: "Microphone Array", value: "8-microphone system" },
    { label: "Ambient Sound", value: "Speak-to-Chat included" },
    { label: "AI Processing", value: "Real-time environmental scan" },
  ]},
  { category: "Battery & Connectivity", items: [
    { label: "Battery Life", value: "Up to 30 hours (ANC on)" },
    { label: "Quick Charge", value: "10 min = 5 hours" },
    { label: "Bluetooth", value: "5.3, multipoint" },
    { label: "Weight", value: "250g" },
  ]},
];

const HIGHLIGHTS = [
  { icon: "◎", title: "Industry-Leading ANC", desc: "Sony's most powerful noise cancelling yet, powered by an 8-microphone system and AI." },
  { icon: "◉", title: "Hi-Res Wireless Audio", desc: "LDAC transmits three times more data than standard Bluetooth for near-lossless quality." },
  { icon: "◈", title: "30-Hour Battery", desc: "All-day listening with ANC enabled, plus rapid charging for when you're on the move." },
  { icon: "◇", title: "Multipoint Connection", desc: "Seamlessly connect to two devices simultaneously—switch without skipping a beat." },
];

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function SpecsSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "#050505" }}
    >
      {/* Divider gradient */}
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(0,80,255,0.4), rgba(0,214,255,0.4), transparent)" }}
      />

      {/* Highlights */}
      <div className="max-w-[1200px] mx-auto px-6 pt-28 pb-20">
        <FadeIn className="text-center mb-16">
          <p className="text-[10px] font-semibold tracking-[0.4em] uppercase mb-4" style={{ color: "#00D6FF" }}>
            Why WH‑1000XM6
          </p>
          <h2
            className="gradient-text-subtle font-bold tracking-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.04em" }}
          >
            Engineered without compromise.
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.map(({ icon, title, desc }, i) => (
            <FadeIn key={title} delay={i * 0.08}>
              <div
                className="rounded-2xl p-6 h-full"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span
                  className="block text-2xl mb-5"
                  style={{ color: "#0050FF" }}
                >
                  {icon}
                </span>
                <h3 className="text-white/90 font-semibold text-[15px] mb-2 tracking-tight">{title}</h3>
                <p className="text-white/40 text-[13px] leading-relaxed">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Specs table */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-24">
          <FadeIn className="text-center mb-16">
            <p className="text-[10px] font-semibold tracking-[0.4em] uppercase mb-4" style={{ color: "#00D6FF" }}>
              Specifications
            </p>
            <h2
              className="gradient-text-subtle font-bold tracking-tight"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", letterSpacing: "-0.04em" }}
            >
              The technical details.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SPECS.map(({ category, items }, ci) => (
              <FadeIn key={category} delay={ci * 0.1}>
                <div>
                  <h3
                    className="font-semibold text-[13px] tracking-wider uppercase mb-5"
                    style={{ color: "#00D6FF" }}
                  >
                    {category}
                  </h3>
                  <div className="space-y-0">
                    {items.map(({ label, value }, ii) => (
                      <div
                        key={label}
                        className={`flex justify-between py-3.5 ${
                          ii < items.length - 1 ? "border-b border-white/[0.05]" : ""
                        }`}
                      >
                        <span className="text-white/35 text-[13px]">{label}</span>
                        <span className="text-white/80 text-[13px] font-medium text-right ml-4">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.05)" }}
      >
        <FadeIn className="max-w-[1200px] mx-auto px-6 py-24 text-center">
          <h2
            className="gradient-text font-black tracking-tight leading-tight mb-5"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", letterSpacing: "-0.04em" }}
          >
            Ready to experience<br />true silence?
          </h2>
          <p className="text-white/35 text-base mb-10 max-w-md mx-auto leading-relaxed">
            Join millions who've already discovered what it means to hear only what matters.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 50px rgba(0,80,255,0.65)" }}
              whileTap={{ scale: 0.97 }}
              className="px-9 py-4 rounded-full text-white text-sm font-semibold tracking-tight"
              style={{
                background: "linear-gradient(135deg, #0050FF 0%, #00D6FF 100%)",
                boxShadow: "0 0 30px rgba(0,80,255,0.4), inset 0 1px 0 rgba(255,255,255,0.18)",
                transition: "box-shadow 0.3s",
              }}
            >
              Buy WH‑1000XM6
            </motion.button>
            <button className="text-white/40 text-sm font-medium hover:text-white/80 transition-colors duration-200 underline underline-offset-4 decoration-white/20">
              Compare headphones →
            </button>
          </div>
        </FadeIn>
      </div>

      {/* Footer */}
      <div
        className="border-t"
        style={{ borderColor: "rgba(255,255,255,0.04)" }}
      >
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/20 text-xs font-medium tracking-tight">
            © 2025 Sony Group Corporation. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/20 text-xs hover:text-white/50 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
