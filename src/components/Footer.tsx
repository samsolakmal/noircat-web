"use client";

import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTwitter,
  faTelegram,
  faDiscord,
} from "@fortawesome/free-brands-svg-icons";

const socials = [
  {
    id: "twitter-link",
    icon: faTwitter,
    label: "Twitter / X",
    href: "#",
    accent: "#1d9bf0",
  },
  {
    id: "telegram-link",
    icon: faTelegram,
    label: "Telegram",
    href: "#",
    accent: "#2aabee",
  },
  {
    id: "discord-link",
    icon: faDiscord,
    label: "Discord",
    href: "#",
    accent: "#5865f2",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.05]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-[#00d4ff] opacity-[0.025] blur-[80px]" />
      </div>

      {/* CTA Banner */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="relative rounded-2xl overflow-hidden p-10 lg:p-16 text-center">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/[0.07] via-[#a855f7]/[0.04] to-[#ff2d55]/[0.07] border border-white/[0.06] rounded-2xl" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-5xl mb-6"
            >
              🐱‍👤
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl lg:text-5xl font-bold mb-4"
            >
              Ready to Join the{" "}
              <span className="gradient-text">Shadow?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/40 text-base lg:text-lg mb-10 max-w-xl mx-auto"
            >
              The cat doesn&apos;t wait. Join 12,000+ holders who already embraced the dark side.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <motion.a
                href="#"
                id="footer-buy-btn"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 40px rgba(0,212,255,0.5), 0 0 80px rgba(0,212,255,0.2)",
                }}
                whileTap={{ scale: 0.96 }}
                className="px-8 py-3.5 rounded-xl font-bold text-black bg-gradient-to-r from-[#00d4ff] to-[#0099cc] text-sm"
                style={{ boxShadow: "0 0 25px rgba(0,212,255,0.3)" }}
              >
                🚀 Buy $NOIR Now
              </motion.a>

              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="px-8 py-3.5 rounded-xl font-bold text-white/70 border border-white/10 hover:border-white/20 text-sm transition-all duration-300"
              >
                📄 Read Whitepaper
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="relative border-t border-white/[0.04] max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00d4ff] via-[#a855f7] to-[#ff2d55] flex items-center justify-center text-black font-black text-xs">
              N
            </div>
            <span
              className="text-base font-bold"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              <span className="text-white">Noir</span>
              <span className="gradient-text">Cat</span>
            </span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <motion.a
                key={social.id}
                id={social.id}
                href={social.href}
                whileHover={{
                  scale: 1.15,
                  y: -2,
                  color: social.accent,
                  boxShadow: `0 0 20px ${social.accent}44`,
                }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white/40 border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.06] transition-all duration-300"
              >
                <FontAwesomeIcon icon={social.icon} className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-xs text-white/20 text-center md:text-right">
            © 2025 NoirCat. All rights reserved.
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> · </span>
            Not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
