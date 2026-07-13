"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const phases = [
  {
    id: "phase-1",
    phase: "Phase 01",
    title: "Stealth Launch",
    status: "complete",
    statusLabel: "Completed",
    accent: "#00d4ff",
    items: [
      "Fair token launch with zero insider wallets",
      "Liquidity pool seeded & locked permanently",
      "Smart contract audit by Certik",
      "Community wallet renounced",
      "CoinGecko & CMC listing",
    ],
    icon: "🌑",
  },
  {
    id: "phase-2",
    phase: "Phase 02",
    title: "Marketing Blitz",
    status: "active",
    statusLabel: "In Progress",
    accent: "#a855f7",
    items: [
      "Tier-1 influencer partnerships (KOL drops)",
      "Viral Twitter / X campaign launch",
      "Telegram community scaling to 50K+",
      "Centralized exchange listings (Tier 2+)",
      "NFT airdrop for early holders",
    ],
    icon: "🚀",
  },
  {
    id: "phase-3",
    phase: "Phase 03",
    title: "Utility & Domination",
    status: "upcoming",
    statusLabel: "Coming Soon",
    accent: "#ff2d55",
    items: [
      "NoirCat DEX — zero-fee swaps",
      "DAO governance voting platform",
      "NoirNFT collection (10,000 cats)",
      "Tier-1 CEX listing (Binance / Coinbase)",
      "NoirCat staking & yield protocol",
    ],
    icon: "⚡",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export default function RoadmapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="roadmap" className="relative py-28 lg:py-36 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] rounded-full bg-[#a855f7] opacity-[0.03] blur-[120px]" />
        <div className="absolute top-20 right-10 w-[300px] h-[300px] rounded-full bg-[#00d4ff] opacity-[0.03] blur-[80px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00d4ff]/20 bg-[#00d4ff]/[0.06] text-[#00d4ff] text-xs font-semibold tracking-widest uppercase mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" />
            The Path Forward
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold mb-5"
          >
            Our <span className="gradient-text">Roadmap</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/45 text-base lg:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Three phases. One vision. World domination starts in the shadows.
          </motion.p>
        </div>

        {/* Timeline */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[1px] lg:-translate-x-1/2">
            <div className="h-full w-full bg-gradient-to-b from-[#00d4ff]/30 via-[#a855f7]/20 to-[#ff2d55]/20" />
            {/* Animated glow on line */}
            <motion.div
              animate={{ y: ["0%", "100%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent via-white/20 to-transparent"
            />
          </div>

          {phases.map((phase, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={phase.id}
                id={phase.id}
                variants={itemVariants}
                className={`relative flex items-start gap-8 mb-12 last:mb-0 ${
                  isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                } flex-row`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    isLeft ? "lg:text-right lg:pr-12" : "lg:pl-12"
                  } pl-16 lg:pl-0`}
                >
                  <motion.div
                    whileHover={{
                      y: -4,
                      borderColor: `${phase.accent}33`,
                      boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 40px ${phase.accent}15`,
                    }}
                    className="relative p-6 lg:p-8 rounded-2xl border border-white/[0.06] bg-[#111]/60 backdrop-blur-xl transition-all duration-400 group overflow-hidden"
                  >
                    {/* Corner accent */}
                    <div
                      className={`absolute top-0 ${isLeft ? "right-0 lg:left-0 lg:right-auto" : "right-0"} w-32 h-32 opacity-[0.05] transition-opacity group-hover:opacity-[0.1]`}
                      style={{
                        background: `radial-gradient(circle at corner, ${phase.accent}, transparent)`,
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4 lg:justify-start">
                        <span className="text-xl">{phase.icon}</span>
                        <div>
                          <div
                            className="text-xs font-semibold uppercase tracking-widest mb-0.5"
                            style={{ color: phase.accent }}
                          >
                            {phase.phase}
                          </div>
                          <div
                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                              phase.status === "complete"
                                ? "bg-[#10b981]/15 text-[#10b981]"
                                : phase.status === "active"
                                ? "bg-[#a855f7]/15 text-[#a855f7] animate-pulse"
                                : "bg-white/[0.06] text-white/40"
                            }`}
                          >
                            {phase.statusLabel}
                          </div>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-4">
                        {phase.title}
                      </h3>

                      <ul className="space-y-2">
                        {phase.items.map((item, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2.5 text-sm text-white/50"
                          >
                            <span
                              className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: phase.accent, opacity: 0.7 }}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom line */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${phase.accent}66, transparent)`,
                      }}
                    />
                  </motion.div>
                </div>

                {/* Center Node */}
                <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-8">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="relative w-12 h-12 flex items-center justify-center"
                  >
                    {/* Outer ring */}
                    <div
                      className="absolute inset-0 rounded-full opacity-20"
                      style={{ border: `1px solid ${phase.accent}` }}
                    />
                    {/* Pulse ring */}
                    {phase.status === "active" && (
                      <motion.div
                        animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full"
                        style={{ border: `1px solid ${phase.accent}` }}
                      />
                    )}
                    {/* Center dot */}
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        background: phase.accent,
                        boxShadow: `0 0 15px ${phase.accent}88`,
                      }}
                    />
                  </motion.div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden lg:block flex-1" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}