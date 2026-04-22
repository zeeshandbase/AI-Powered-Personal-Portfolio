"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Globe, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import projectsData from "@/data/projects.json";

const filters = [
  { label: "All", value: "all" },
  { label: "AI Projects", value: "ai" },
  { label: "Web Projects", value: "web" },
];

export default function ProjectsPage() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? projectsData : projectsData.filter((p) => p.category === active);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="text-[#FCB800] text-sm font-semibold uppercase tracking-widest mb-3">
            Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Projects
          </h1>
          <p className="text-gray-400 max-w-xl">
            A collection of AI systems, web applications, and tools I&apos;ve built
            — from local LLM stacks to production agentic workflows.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 mb-10 flex-wrap"
        >
          <Filter size={14} className="text-gray-500" />
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                active === f.value
                  ? "bg-[#FCB800] text-black"
                  : "border border-[#1f1f1f] text-gray-400 hover:border-[#FCB800]/40 hover:text-white"
              )}
            >
              {f.label}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-600">
            {filtered.length} projects
          </span>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="group p-6 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a] hover:border-[#FCB800]/40 transition-all duration-300 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{project.emoji}</div>
                  <div className="flex items-center gap-1">
                    {project.category === "ai" ? (
                      <Bot size={14} className="text-[#FCB800]" />
                    ) : (
                      <Globe size={14} className="text-blue-400" />
                    )}
                    <span className={cn(
                      "text-xs font-medium",
                      project.category === "ai" ? "text-[#FCB800]" : "text-blue-400"
                    )}>
                      {project.category.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-white font-bold mb-2 group-hover:text-[#FCB800] transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-full border border-[#FCB800]/20 text-[#FCB800] bg-[#FCB800]/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1 pt-4 border-t border-[#1f1f1f]">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs text-gray-600 px-2 py-0.5 rounded bg-[#111]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                {project.highlights && (
                  <ul className="mt-3 space-y-1">
                    {project.highlights.slice(0, 2).map((h) => (
                      <li key={h} className="text-xs text-gray-600 flex items-start gap-1.5">
                        <span className="text-[#FCB800] mt-0.5 flex-shrink-0">›</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
