"use client";

import { motion } from "framer-motion";

const tech = [
  { name: "Claude AI", color: "#CC785C" },
  { name: "Python", color: "#3776AB" },
  { name: "FastAPI", color: "#009688" },
  { name: "LangChain", color: "#1C3C3C" },
  { name: "Ollama", color: "#fff" },
  { name: "MCP", color: "#FCB800" },
  { name: "PostgreSQL", color: "#336791" },
  { name: "BigQuery", color: "#4285F4" },
  { name: "Docker", color: "#2496ED" },
  { name: "React.js", color: "#61DAFB" },
  { name: "Next.js", color: "#fff" },
  { name: "Streamlit", color: "#FF4B4B" },
  { name: "LiveKit", color: "#7C3AED" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "GitHub", color: "#fff" },
];

export default function TechStack() {
  return (
    <section className="py-16 border-t border-[#111] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-8">
        <p className="text-center text-xs text-gray-600 uppercase tracking-widest">
          Technologies I work with
        </p>
      </div>

      {/* Scrolling ticker */}
      <div className="relative">
        <div className="flex gap-6 animate-[scroll_20s_linear_infinite] w-max">
          {[...tech, ...tech].map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#1f1f1f] bg-[#0a0a0a] whitespace-nowrap text-sm text-gray-400 hover:text-white hover:border-[#FCB800]/30 transition-colors"
            >
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: t.color }}
              />
              {t.name}
            </div>
          ))}
        </div>
        <style jsx>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </div>
    </section>
  );
}
