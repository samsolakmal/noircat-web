"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.1,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

const tokenStats = [
  {
    id: "total-supply",
    icon: "💎",
    label: "Total Supply",
    value: "1,000,000,000",
    suffix: "$NOIR",
    accent: "#00d4ff",
    desc: "Fixed forever. No minting. Ever.",
    glow: "rgba(0,212,255,0.12)",
  },
  {
    id: "buy-tax",
    icon: "🚀",
    label: "Buy Tax",
    value: "0",
    suffix: "%",
    accent: "#a855f7",
    desc: "Zero friction on entry. Accumulate freely.",
    glow: "rgba(168,85,247,0.12)",
  },
  {
    id: "sell-tax",
    icon: "⚡",
    label: "Sell Tax",
    value: "0",
    suffix: "%",
    accent: "#ff2d55",
    desc: "Zero tax on exit. True freedom.",
    glow: "rgba(255,45,85,0.12)",
  },
  {
    id: "liquidity",
    icon: "🔒",
    label: "Liquidity",
    value: "100",
    suffix: "%",
    accent: "#10b981",
    desc: "Locked & burned. Rug-proof forever.",
    glow: "rgba(16,185,129,0.12)",
  },
];

const distribution = [
  { label: "Public / Liquidity", pct: 70, color: "#00d4ff" },
  { label: "Community Rewards", pct: 15, color: "#a855f7" },
  { label: "Marketing", pct: 10, color: "#ff2d55" },
  { label: "Development", pct: 5, color: "#10b981" },
];

export default function TokenomicsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tokenomics" className="relative py-28 lg:py-36 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 -translate-y-1/2 -right-40 w-[600px] h-[600px] rounded-full bg-[#ff2d55] opacity-[0.03] blur-[120px]" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-[#00d4ff] opacity-[0.02] blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#ff2d55]/20 bg-[#ff2d55]/[0.06] text-[#ff2d55] text-xs font-semibold tracking-widest uppercase mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff2d55]" />
            Token Details
          </motion.div>

          <motion.h2
            custom={1}
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-4xl lg:text-5xl font-bold mb-5"
          >
            <span className="gradient-text">Tokenomics</span>
          </motion.h2>

          <motion.p
            custom={2}
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-white/45 text-base lg:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Clean, transparent, and built to last. The economics of $NOIR are
            engineered to reward holders and punish paper hands.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {tokenStats.map((stat, i) => (
            <motion.div
              key={stat.id}
              id={stat.id}
              custom={i + 3}
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{
                y: -6,
                boxShadow: `0 25px 50px rgba(0,0,0,0.5), 0 0 40px ${stat.glow}`,
                borderColor: `${stat.accent}33`,
              }}
              className="relative p-6 lg:p-8 rounded-2xl border border-white/[0.06] bg-[#111]/60 backdrop-blur-xl transition-all duration-400 group cursor-default overflow-hidden"
            >
              {/* Gradient corner */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.12]"
                style={{ background: `radial-gradient(circle at top right, ${stat.accent}, transparent)` }}
              />

              <div className="relative z-10">
                <div className="text-2xl mb-4">{stat.icon}</div>
                <div className="text-xs text-white/40 uppercase tracking-widest mb-2 font-medium">
                  {stat.label}
                </div>
                <div
                  className="text-3xl lg:text-4xl font-bold mb-1 transition-colors duration-300"
                  style={{ color: stat.accent }}
                >
                  {stat.value}
                  <span className="text-lg ml-1 opacity-70">{stat.suffix}</span>
                </div>
                <p className="text-xs text-white/35 mt-3 leading-relaxed">
                  {stat.desc}
                </p>
              </div>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${stat.accent}66, transparent)` }}
              />
            </motion.div>
          ))}
        </div>

        {/* Distribution Card */}
        <motion.div
          custom={8}
          variants={fadeUpVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="rounded-2xl border border-white/[0.06] bg-[#111]/60 backdrop-blur-xl p-8 lg:p-10"
        >
          <h3 className="text-xl font-bold text-white mb-2">Token Distribution</h3>
          <p className="text-white/40 text-sm mb-8">Transparent allocation — every wallet is verifiable on-chain.</p>

          <div className="space-y-4">
            {distribution.map((item, i) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="w-28 text-sm text-white/50 shrink-0">{item.label}</span>
                <div className="flex-1 h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${item.pct}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${item.color}cc, ${item.color})` }}
                  />
                </div>
                <span
                  className="text-sm font-bold w-10 text-right"
                  style={{ color: item.color }}
                >
                  {item.pct}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}