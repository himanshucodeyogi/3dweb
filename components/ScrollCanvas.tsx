"use client";

import {
  useRef,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  useScroll,
  useTransform,
  motion,
  useMotionValueEvent,
} from "framer-motion";

const TOTAL_FRAMES = 240;

function frameSrc(index: number): string {
  return `/frames/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;
}

export default function ScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ----------- draw a single frame onto canvas -----------
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const images = imagesRef.current;
    if (!canvas || !images[frameIndex]) return;
    const img = images[frameIndex];
    if (!img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Fill background matching the frame's dark background
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, cw, ch);

    // "contain" scaling — keeps whole headphone visible
    const scale = Math.min(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.drawImage(img, sx, sy, sw, sh);
  }, []);

  // ----------- preload all images -----------
  useEffect(() => {
    let count = 0;
    const images: HTMLImageElement[] = Array(TOTAL_FRAMES);

    const onProgress = () => {
      count++;
      setLoadProgress(Math.round((count / TOTAL_FRAMES) * 100));
      if (count === TOTAL_FRAMES) {
        imagesRef.current = images;
        setLoaded(true);
        drawFrame(0);
      }
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.onload = onProgress;
      img.onerror = onProgress;
      img.src = frameSrc(i);
      images[i] = img;
    }

    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame]);

  // ----------- resize canvas to fill viewport -----------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (loaded) drawFrame(currentFrameRef.current);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [loaded, drawFrame]);

  // ----------- drive canvas from scroll -----------
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(latest * (TOTAL_FRAMES - 1)))
    );
    if (idx === currentFrameRef.current) return;
    currentFrameRef.current = idx;
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => drawFrame(idx));
  });

  // -------- per-section motion values --------
  // Hero  0–17%
  const heroOpacity = useTransform(scrollYProgress, [0, 0.04, 0.13, 0.18], [0, 1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, -50]);

  // Engineering  15–42%
  const engOpacity = useTransform(scrollYProgress, [0.15, 0.21, 0.36, 0.43], [0, 1, 1, 0]);
  const engX = useTransform(scrollYProgress, [0.15, 0.23], [-70, 0]);

  // Noise cancel  40–67%
  const noiseOpacity = useTransform(scrollYProgress, [0.4, 0.46, 0.61, 0.68], [0, 1, 1, 0]);
  const noiseX = useTransform(scrollYProgress, [0.4, 0.48], [70, 0]);

  // Sound  65–87%
  const soundOpacity = useTransform(scrollYProgress, [0.65, 0.71, 0.81, 0.88], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.65, 0.73], [50, 0]);

  // CTA  85–100%
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.91], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.93], [50, 0]);

  // Scroll hint
  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  return (
    <div ref={containerRef} style={{ height: "500vh", position: "relative" }}>
      <div
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: "100vh" }}
      >
        {/* ---- Loading overlay ---- */}
        {!loaded && (
          <div className="absolute inset-0 bg-[#050505] flex flex-col items-center justify-center z-30">
            <p className="text-white/30 text-[10px] font-semibold tracking-[0.35em] uppercase mb-8">
              Loading
            </p>
            <div className="relative w-56 h-px bg-white/10 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 h-full transition-all duration-200"
                style={{
                  width: `${loadProgress}%`,
                  background: "linear-gradient(to right, #0050FF, #00D6FF)",
                }}
              />
            </div>
            <p className="text-white/20 text-xs mt-5 tabular-nums">{loadProgress}%</p>
          </div>
        )}

        {/* ---- Canvas ---- */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{ width: "100%", height: "100%" }}
        />

        {/* ---- Ambient glow ---- */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 52%, rgba(0,50,200,0.05) 0%, transparent 65%)",
          }}
        />

        {/* ============================================================
            STORY OVERLAY — HERO  (0–18%)
        ============================================================ */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none select-none"
        >
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="block text-[10px] font-semibold tracking-[0.4em] uppercase mb-7"
            style={{ color: "#00D6FF" }}
          >
            Sony Flagship · 2025
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="gradient-text-subtle font-black tracking-tight leading-none mb-5"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", letterSpacing: "-0.04em" }}
          >
            WH‑1000XM6
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.68, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/75 font-light tracking-tight mb-4"
            style={{ fontSize: "clamp(1.3rem, 3vw, 2.4rem)", letterSpacing: "-0.02em" }}
          >
            Silence, perfected.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : {}}
            transition={{ delay: 0.9, duration: 0.9 }}
            className="text-white/35 text-sm md:text-base font-normal max-w-sm leading-relaxed"
          >
            Flagship wireless noise cancelling, re‑engineered for a world that never stops.
          </motion.p>
        </motion.div>

        {/* ============================================================
            STORY OVERLAY — ENGINEERING  (15–43%)
        ============================================================ */}
        <motion.div
          style={{ opacity: engOpacity, x: engX }}
          className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 pointer-events-none select-none"
        >
          <div className="max-w-[360px]">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-5 h-px"
                style={{ background: "linear-gradient(to right,#0050FF,#00D6FF)" }}
              />
              <span className="text-[10px] font-semibold tracking-[0.35em] uppercase" style={{ color: "#00D6FF" }}>
                Internal Architecture
              </span>
            </div>

            <h2
              className="gradient-text-subtle font-bold tracking-tight leading-tight mb-6"
              style={{ fontSize: "clamp(1.7rem, 3.5vw, 2.8rem)", letterSpacing: "-0.03em" }}
            >
              Precision‑engineered<br />for silence.
            </h2>

            <div className="space-y-4">
              <p className="text-white/50 text-[15px] leading-relaxed">
                Custom 40mm drivers and sealed acoustic chambers deliver studio‑grade clarity with surgical precision.
              </p>
              <p className="text-white/50 text-[15px] leading-relaxed">
                Every component is tuned for balance, power, and all-day comfort—hour after hour.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "40mm", sub: "Custom Drivers" },
                { label: "30hr", sub: "Battery Life" },
              ].map(({ label, sub }) => (
                <div key={label} className="border border-white/[0.07] rounded-xl p-3 bg-white/[0.02]">
                  <p
                    className="font-bold text-white/90 leading-none mb-1"
                    style={{ fontSize: "1.25rem", letterSpacing: "-0.03em" }}
                  >
                    {label}
                  </p>
                  <p className="text-white/35 text-[11px] tracking-wider uppercase">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            STORY OVERLAY — NOISE CANCELLING  (40–68%)
        ============================================================ */}
        <motion.div
          style={{ opacity: noiseOpacity, x: noiseX }}
          className="absolute inset-0 flex flex-col justify-center items-end px-8 md:px-20 pointer-events-none select-none"
        >
          <div className="max-w-[360px] text-right">
            <div className="flex items-center justify-end gap-3 mb-5">
              <span className="text-[10px] font-semibold tracking-[0.35em] uppercase" style={{ color: "#00D6FF" }}>
                Adaptive Intelligence
              </span>
              <div
                className="w-5 h-px"
                style={{ background: "linear-gradient(to left,#0050FF,#00D6FF)" }}
              />
            </div>

            <h2
              className="gradient-text-subtle font-bold tracking-tight leading-tight mb-6"
              style={{ fontSize: "clamp(1.7rem, 3.5vw, 2.8rem)", letterSpacing: "-0.03em" }}
            >
              Adaptive noise<br />cancelling, redefined.
            </h2>

            <div className="space-y-3 mb-8">
              {[
                "Multi-microphone array listens in every direction.",
                "Real-time noise analysis adapts to your environment.",
                "Your music stays pure—planes, trains, crowds fade away.",
              ].map((line) => (
                <div key={line} className="flex items-center justify-end gap-3">
                  <p className="text-white/50 text-[15px] leading-relaxed">{line}</p>
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: "#0050FF", boxShadow: "0 0 8px #0050FF" }}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "8-mic", sub: "Array System" },
                { label: "AI", sub: "Real-Time Analysis" },
              ].map(({ label, sub }) => (
                <div key={label} className="border border-white/[0.07] rounded-xl p-3 bg-white/[0.02]">
                  <p
                    className="font-bold text-white/90 leading-none mb-1"
                    style={{ fontSize: "1.25rem", letterSpacing: "-0.03em" }}
                  >
                    {label}
                  </p>
                  <p className="text-white/35 text-[11px] tracking-wider uppercase">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            STORY OVERLAY — SOUND QUALITY  (65–88%)
        ============================================================ */}
        <motion.div
          style={{ opacity: soundOpacity, y: soundY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none select-none"
        >
          <div className="max-w-[520px]">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="w-5 h-px" style={{ background: "linear-gradient(to right,#0050FF,#00D6FF)" }} />
              <span className="text-[10px] font-semibold tracking-[0.35em] uppercase" style={{ color: "#00D6FF" }}>
                Premium Audio
              </span>
              <div className="w-5 h-px" style={{ background: "linear-gradient(to left,#0050FF,#00D6FF)" }} />
            </div>

            <h2
              className="gradient-text-subtle font-bold tracking-tight leading-tight mb-6"
              style={{ fontSize: "clamp(1.7rem, 3.5vw, 2.8rem)", letterSpacing: "-0.03em" }}
            >
              Immersive, lifelike sound.
            </h2>

            <p className="text-white/50 text-[15px] leading-relaxed mb-3 max-w-md mx-auto">
              High-performance drivers unlock detail, depth, and texture in every track—revealing nuance you never knew was there.
            </p>
            <p className="text-white/50 text-[15px] leading-relaxed max-w-md mx-auto">
              AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive and present.
            </p>

            <div className="mt-8 flex items-center justify-center gap-6">
              {[
                { label: "360°", sub: "Spatial Audio" },
                { label: "Hi-Res", sub: "Wireless Audio" },
                { label: "LDAC", sub: "Codec Support" },
              ].map(({ label, sub }) => (
                <div key={label} className="text-center">
                  <p
                    className="font-bold text-white/90 leading-none mb-1"
                    style={{ fontSize: "1.1rem", letterSpacing: "-0.02em" }}
                  >
                    {label}
                  </p>
                  <p className="text-white/30 text-[10px] tracking-wider uppercase">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            STORY OVERLAY — CTA  (85–100%)
        ============================================================ */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 select-none"
        >
          <span
            className="block text-[10px] font-semibold tracking-[0.4em] uppercase mb-6"
            style={{ color: "#00D6FF" }}
          >
            Sony WH‑1000XM6 · Available Now
          </span>

          <h2
            className="gradient-text font-black tracking-tight leading-tight mb-4"
            style={{ fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)", letterSpacing: "-0.04em" }}
          >
            Hear everything.<br />Feel nothing else.
          </h2>

          <p className="text-white/40 text-sm md:text-base mb-10 max-w-sm leading-relaxed">
            WH‑1000XM6. Designed for focus, crafted for comfort.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 45px rgba(0,80,255,0.6)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3.5 rounded-full text-white text-sm font-semibold tracking-tight transition-shadow duration-300"
              style={{
                background: "linear-gradient(135deg, #0050FF 0%, #00D6FF 100%)",
                boxShadow: "0 0 25px rgba(0,80,255,0.4), inset 0 1px 0 rgba(255,255,255,0.18)",
              }}
            >
              Experience WH‑1000XM6
            </motion.button>

            <button className="text-white/40 text-sm font-medium hover:text-white/80 transition-colors duration-200 underline underline-offset-4 decoration-white/20">
              See full specs →
            </button>
          </div>

          <p className="text-white/20 text-xs mt-10 tracking-wide">
            Engineered for airports, offices, and everything in between.
          </p>
        </motion.div>

        {/* ---- Scroll hint ---- */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none select-none"
        >
          <span className="text-white/25 text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <div
            className="w-px h-9"
            style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
