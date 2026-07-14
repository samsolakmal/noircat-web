"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.12,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

const features = [
  {
    icon: "🔒",
    title: "Liquidity Locked",
    desc: "Smart contract audited, liquidity permanently locked. No rug, no games — just $NOIR.",
  },
  {
    icon: "🔥",
    title: "Deflationary Burn",
    desc: "A portion of every transaction is burned into oblivion, making $NOIR rarer with every trade.",
  },
  {
    icon: "⚡",
    title: "Zero Tax Model",
    desc: "0% buy / 0% sell tax. Maximum capital efficiency. Keep every satoshi you earn.",
  },
  {
    icon: "🌑",
    title: "Stealth Born",
    desc: "No VC allocation. No insider wallets. Fair launched in the shadow — for the community.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 lg:py-36 overflow-hidden" ref={ref}>
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[300px] rounded-full bg-[#a855f7] opacity-[0.035] blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] rounded-full bg-[#00d4ff] opacity-[0.03] blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#a855f7]/20 bg-[#a855f7]/[0.06] text-[#a855f7] text-xs font-semibold tracking-widest uppercase mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7]" />
            Who We Are
          </motion.div>

          <motion.h2
            custom={1}
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-4xl lg:text-5xl font-bold mb-5"
          >
            What is{" "}
            <span className="gradient-text">NoirCat?</span>
          </motion.h2>

          <motion.p
            custom={2}
            variants={fadeUpVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-white/45 text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            NoirCat ($NOIR) is not just another meme coin. It&apos;s a movement.
            A darknet phantom prowling the Robinhood blockchain with surgical precision,
            radical transparency, and a community sharper than midnight.
          </motion.p>
        </div>

        {/* Main About Card */}
        <motion.div
          custom={3}
          variants={fadeUpVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative rounded-2xl overflow-hidden mb-10 group"
        >
          <div
            className="relative p-8 lg:p-12 rounded-2xl border border-white/[0.06] bg-[#111]/60 backdrop-blur-xl"
            style={{ boxShadow: "0 0 80px rgba(168,85,247,0.05)" }}
          >
            {/* Decorative corner lines */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-[#a855f7]/20 rounded-tl-2xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-[#00d4ff]/20 rounded-br-2xl pointer-events-none" />

            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="text-4xl lg:text-5xl mb-6">🐱‍👤</div>
                <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-white">
                  Shadow-born. Community-owned.
                </h3>
                <p className="text-white/50 leading-relaxed mb-6">
                  NoirCat emerges from the darkest corner of the crypto ecosystem —
                  a stealthy apex predator built on Robihood&apos;s lightning-fast rails.
                  No venture capital. No pre-sales. No insider advantages. Just pure,
                  uncut market mechanics in the hands of the people.
                </p>
                <p className="text-white/50 leading-relaxed">
                  With a zero-tax model, permanently locked liquidity, and a
                  hyper-engaged community, $NOIR is engineered for longevity,
                  not just a pump. The cat is out of the bag — and it&apos;s going
                  straight to the moon.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Fair Launch", icon: "⚖️" },
                  { label: "Renounced Contract", icon: "📜" },
                  { label: "Robinhood Chain", icon: "⚡" },
                  { label: "Community DAO", icon: "🗳️" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ scale: 1.03, borderColor: "rgba(0,212,255,0.25)" }}
                    className="flex flex-col items-center justify-center gap-3 p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] text-center cursor-default transition-all duration-300 group/item"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-sm font-medium text-white/60 group-hover/item:text-white/90 transition-colors">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              custom={i + 4}
              variants={fadeUpVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{
                y: -4,
                borderColor: "rgba(0,212,255,0.2)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 30px rgba(0,212,255,0.06)",
              }}
              className="p-6 rounded-2xl border border-white/[0.06] bg-[#111]/50 backdrop-blur-sm transition-all duration-300 cursor-default group"
            >
              <div className="text-2xl mb-4">{feat.icon}</div>
              <h4 className="text-sm font-semibold text-white mb-2 group-hover:text-[#00d4ff] transition-colors duration-300">
                {feat.title}
              </h4>
              <p className="text-xs text-white/40 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}