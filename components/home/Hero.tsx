"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download, Sparkles, Bot, Database, Code2, MapPin } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

const roles = [
  "AI Engineer",
  2000,
  "Python Developer",
  2000,
  "Agentic RAG Specialist",
  2000,
  "Data Scientist",
  2000,
  "DBMS Expert",
  2000,
];

const stats = [
  { label: "AI Projects", value: "10+" },
  { label: "Web Projects", value: "12+" },
  { label: "Technologies", value: "20+" },
  { label: "At NAVTTC", value: "Active" },
];

const floatingBadges = [
  { icon: Bot,      label: "Gen AI",       position: "top-4 -left-6",    delay: 0.8 },
  { icon: Sparkles, label: "Agentic RAG",  position: "top-1/3 -right-8", delay: 1.0 },
  { icon: Database, label: "DBMS",         position: "bottom-1/3 -left-8",delay: 1.2 },
  { icon: Code2,    label: "Python",       position: "bottom-4 -right-4", delay: 1.4 },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden pt-16">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(252,184,0,0.2) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-[#FCB800]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#FCB800]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Text Content ── */}
          <div className="order-2 lg:order-1">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FCB800]/30 bg-[#FCB800]/5 text-[#FCB800] text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FCB800] animate-pulse" />
              Available for opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-3 leading-[1.05]"
            >
              Zeeshan
              <br />
              <span className="gradient-text">Haider</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-400 mb-2 h-7 flex items-center gap-2"
            >
              <span className="text-gray-600">{">"}</span>
              <TypeAnimation
                sequence={roles}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-[#FCB800] font-semibold"
              />
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-center gap-1.5 text-gray-500 text-sm mb-6"
            >
              <MapPin size={12} className="text-[#FCB800]" />
              Lahore, Pakistan · NAVTTC AI Engineer
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-gray-400 text-base leading-relaxed mb-8 max-w-lg"
            >
              Building production-grade{" "}
              <span className="text-white font-medium">Agentic RAG systems</span>,{" "}
              <span className="text-white font-medium">Multi-Agent workflows</span>, and{" "}
              <span className="text-white font-medium">MCP integrations</span> at NAVTTC.
              Turning complex AI concepts into real-world tools with Python & FastAPI.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FCB800] text-black font-bold rounded-xl hover:bg-[#e5a800] transition-all duration-200 hover:scale-105 shadow-lg shadow-[#FCB800]/20"
              >
                View Projects
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#1f1f1f] text-white font-semibold rounded-xl hover:border-[#FCB800]/50 hover:bg-[#FCB800]/5 transition-all duration-200"
              >
                <Bot size={16} className="text-[#FCB800]" />
                Ask My AI Twin
              </Link>
              <a
                href="/zeeshan-resume.pdf"
                download="Zeeshan Haider Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#1f1f1f] text-gray-400 font-medium rounded-xl hover:text-white hover:border-white/20 transition-all duration-200"
              >
                <Download size={15} />
                Resume
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="grid grid-cols-4 gap-3"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-0.5 p-3 rounded-xl border border-[#1f1f1f] bg-[#0a0a0a] hover:border-[#FCB800]/30 transition-all"
                >
                  <span className="text-xl font-black text-[#FCB800]">{stat.value}</span>
                  <span className="text-[10px] text-gray-600 uppercase tracking-wider text-center leading-tight">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT: Profile Image ── */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              {/* Outer glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FCB800]/30 via-transparent to-[#FCB800]/10 blur-xl scale-110" />

              {/* Border frame */}
              <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-[#FCB800] via-[#FCB800]/50 to-[#FCB800]/20">
                {/* Image container */}
                <div className="relative w-72 h-[420px] sm:w-80 sm:h-[460px] rounded-3xl overflow-hidden bg-[#0a0a0a]">
                  <Image
                    src="/zeeshan.jpg"
                    alt="Zeeshan Haider — AI Engineer"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 288px, 320px"
                  />
                  {/* Bottom overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Name badge at bottom of image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/70 backdrop-blur-md rounded-xl px-4 py-2.5 border border-white/10">
                      <p className="text-white font-bold text-sm">Zeeshan Haider</p>
                      <p className="text-[#FCB800] text-xs">AI Engineer · NAVTTC</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating skill badges */}
              {floatingBadges.map(({ icon: Icon, label, position, delay }) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay }}
                  className={`absolute ${position} flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#FCB800]/30 bg-black/80 backdrop-blur-md text-[#FCB800] text-xs font-medium shadow-lg shadow-black/50`}
                >
                  <Icon size={11} />
                  {label}
                </motion.div>
              ))}

              {/* Corner decoration */}
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-[#FCB800] animate-pulse-glow" />
              <div className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full bg-[#FCB800]/50" />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 text-xs"
      >
        <span>scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-4 h-4 border-r-2 border-b-2 border-gray-600 rotate-45"
        />
      </motion.div>
    </section>
  );
}
