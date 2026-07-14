"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const floatAnimation = {
  y: [-18, 18, -18],
  rotate: [-2, 2, -2],
  transition: {
    duration: 5,
    ease: "easeInOut" as const,
    repeat: Infinity,
    repeatType: "loop" as const,
  },
};

const glowPulse = {
  opacity: [0.4, 0.9, 0.4],
  scale: [0.9, 1.1, 0.9],
  transition: {
    duration: 3,
    ease: "easeInOut" as const,
    repeat: Infinity,
  },
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden hero-grid"
    >
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#00d4ff] opacity-[0.04] blur-[120px]" />
        <div className="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full bg-[#ff2d55] opacity-[0.05] blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#a855f7] opacity-[0.02] blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text Content */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 w-fit"
            >
              <span className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/[0.06] text-[#00d4ff] text-xs font-semibold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
                Now Live on Robinhood
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight"
            >
              The{" "}
              <span className="gradient-text">Darkest Cat</span>
              <br />
              <span className="text-white">In Crypto.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base lg:text-lg text-white/50 max-w-lg leading-relaxed"
            >
              Born in the shadows. Bred for dominance.{" "}
              <span className="text-white/70">$NOIR</span> lurks where others
              fear to tread — a stealthy, deflationary force reshaping the
              meme coin landscape.
            </motion.p>

            {/* Contract Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center gap-2"
            >
              <span className="text-xs text-white/30 font-mono">CA:</span>
              <span className="text-xs text-white/40 font-mono tracking-wider bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/[0.06]">
                N01RCaT...xxxx
              </span>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <motion.a
                href="#"
                id="hero-buy-btn"
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 0 40px rgba(0,212,255,0.5), 0 0 80px rgba(0,212,255,0.2)",
                }}
                whileTap={{ scale: 0.96 }}
                className="relative px-7 py-3.5 rounded-xl font-bold text-black bg-gradient-to-r from-[#00d4ff] to-[#0099cc] text-sm overflow-hidden group transition-all duration-300"
                style={{ boxShadow: "0 0 25px rgba(0,212,255,0.25)" }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  🚀 Buy Now
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#00eeff] to-[#00bbdd] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>

              <motion.a
                href="#"
                id="hero-community-btn"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-7 py-3.5 rounded-xl font-bold text-white/80 border border-white/10 hover:border-white/20 hover:bg-white/[0.04] text-sm transition-all duration-300 backdrop-blur-sm"
              >
                <span className="flex items-center gap-2">
                  💬 Join Community
                </span>
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex gap-6 pt-4 border-t border-white/[0.05]"
            >
              {[
                { label: "Holders", value: "12,400+" },
                { label: "Market Cap", value: "$4.2M" },
                { label: "Volume 24h", value: "$840K" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span className="text-lg font-bold text-white">{stat.value}</span>
                  <span className="text-xs text-white/35 uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Coin Image with levitation animation */}
          <div className="relative flex items-center justify-center order-1 lg:order-2">
            {/* Outer ring glow */}
            <motion.div
              animate={glowPulse}
              className="absolute w-[340px] h-[340px] rounded-full bg-gradient-to-br from-[#00d4ff22] via-[#a855f711] to-[#ff2d5522] blur-2xl"
            />
            <motion.div
              animate={{ ...glowPulse, transition: { ...glowPulse.transition, delay: 1 } }}
              className="absolute w-[280px] h-[280px] rounded-full border border-[#00d4ff]/10"
            />

            {/* Floating coin wrapper */}
            <motion.div
              animate={floatAnimation}
              className="relative z-10"
            >
              {/* Coin shadow */}
              <motion.div
                animate={{
                  scaleX: [0.7, 1, 0.7],
                  opacity: [0.3, 0.6, 0.3],
                  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-6 rounded-full bg-[#00d4ff]/30 blur-xl"
              />

              {/* Coin image */}
              <div className="relative w-64 h-64 lg:w-80 lg:h-80">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#00d4ff33] to-[#ff2d5533] blur-lg" />
                <div
                  className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10"
                  style={{ boxShadow: "0 0 60px rgba(0,212,255,0.25), 0 0 120px rgba(0,212,255,0.1), inset 0 0 40px rgba(0,212,255,0.05)" }}
                >
                  <Image
                    src="/coin.jpg"
                    alt="NoirCat Coin"
                    fill
                    sizes="(max-width: 768px) 256px, 320px"
                    className="object-cover"
                    priority
                    onError={(e) => {
                      // Fallback if coin.jpg not found
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                  {/* Overlay gradient for extra polish */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#00d4ff11] via-transparent to-[#ff2d5511]" />
                  {/* Shine effect */}
                  <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-white/10 to-transparent rotate-45 transform" />
                </div>
              </div>

              {/* Orbiting ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20px] rounded-full border border-dashed border-[#00d4ff]/15"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/20 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent"
        />
      </motion.div>
    </section>
  );
}