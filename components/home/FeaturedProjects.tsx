"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import projectsData from "@/data/projects.json";

const featured = projectsData.filter((p) => p.featured);

export default function FeaturedProjects() {
  return (
    <section className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <p className="text-[#FCB800] text-sm font-semibold uppercase tracking-widest mb-3">
          Featured Work
        </p>
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
          AI Projects that ship
        </h2>
        <p className="text-gray-400 max-w-xl">
          Production-grade AI systems built with real tools — not toy demos.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {featured.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group relative p-6 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a] hover:border-[#FCB800]/40 transition-all duration-300 flex flex-col"
          >
            <div className="text-3xl mb-4">{project.emoji}</div>
            <div className="flex flex-wrap gap-1 mb-3">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-full border border-[#FCB800]/20 text-[#FCB800] bg-[#FCB800]/5"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#FCB800] transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed flex-1">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="text-xs text-gray-600 px-2 py-0.5 rounded bg-[#111]"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 text-center"
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[#FCB800] font-semibold hover:gap-3 transition-all"
        >
          View all projects <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  );
}
