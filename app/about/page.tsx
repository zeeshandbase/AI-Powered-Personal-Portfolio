"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Briefcase, GraduationCap, Zap } from "lucide-react";
import skillsData from "@/data/skills.json";
import resumeData from "@/data/resume.json";

const timeline = [
  {
    year: "2024 – Present",
    title: "AI Engineer",
    org: "NAVTTC",
    desc: "Building MCP integrations, Agentic chatbots with FastAPI, and multi-agent RAG workflows for Pakistan's national vocational training body.",
    icon: Briefcase,
  },
  {
    year: "2024",
    title: "AI Program Graduate",
    org: "NAVTTC",
    desc: "Completed intensive Artificial Intelligence program covering LLMs, RAG, and Agentic frameworks.",
    icon: GraduationCap,
  },
  {
    year: "2023 – 2024",
    title: "Full-Stack Developer",
    org: "Freelance",
    desc: "Built web applications using React.js, FastAPI, and Python. Developed movie search engines, dashboards, and e-commerce UIs.",
    icon: Zap,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Hero — two column with photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 grid sm:grid-cols-[1fr_auto] gap-10 items-start"
        >
          <div>
            <p className="text-[#FCB800] text-sm font-semibold uppercase tracking-widest mb-3">
              About Me
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-6">
              I build AI that{" "}
              <span className="gradient-text">actually works</span>
            </h1>
            <div className="flex items-center gap-2 text-gray-400 mb-6">
              <MapPin size={14} className="text-[#FCB800]" />
              <span>Lahore, Pakistan</span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
              {resumeData.summary}
            </p>
          </div>

          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto sm:mx-0 relative flex-shrink-0"
          >
            <div className="relative rounded-2xl p-[2px] bg-gradient-to-br from-[#FCB800] via-[#FCB800]/50 to-[#FCB800]/10">
              <div className="relative w-44 h-52 rounded-2xl overflow-hidden bg-[#0a0a0a]">
                <Image
                  src="/zeeshan.jpg"
                  alt="Zeeshan Haider"
                  fill
                  className="object-cover object-top"
                  sizes="176px"
                />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-5 h-5 rounded-full bg-[#FCB800] animate-pulse-glow" />
          </motion.div>
        </motion.div>

        {/* Roles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-xl font-bold text-white mb-4">What I do</h2>
          <div className="flex flex-wrap gap-2">
            {resumeData.roles.map((role) => (
              <span
                key={role}
                className="px-4 py-2 rounded-full border border-[#FCB800]/30 bg-[#FCB800]/5 text-[#FCB800] text-sm font-medium"
              >
                {role}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-xl font-bold text-white mb-8">Experience</h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#1f1f1f]" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 relative"
                >
                  <div className="w-12 h-12 rounded-full border border-[#FCB800]/30 bg-[#FCB800]/10 flex items-center justify-center flex-shrink-0 z-10">
                    <item.icon size={16} className="text-[#FCB800]" />
                  </div>
                  <div className="flex-1 pb-8">
                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                      {item.year}
                    </span>
                    <h3 className="text-white font-bold mt-1">
                      {item.title}{" "}
                      <span className="text-[#FCB800]">@ {item.org}</span>
                    </h3>
                    <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-xl font-bold text-white mb-8">Skills</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {skillsData.categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-5 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">{cat.icon}</span>
                  <h3 className="text-white font-semibold text-sm">{cat.name}</h3>
                </div>
                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-gray-600">{skill.level}%</span>
                      </div>
                      <div className="h-1 bg-[#1f1f1f] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full bg-[#FCB800] rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
