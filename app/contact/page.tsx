"use client";

import { motion } from "framer-motion";
import { Mail, GitBranch, Link2, MapPin, Bot, Mic } from "lucide-react";
import dynamic from "next/dynamic";

const ChatWidget = dynamic(() => import("@/components/ai/ChatWidget"), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a] flex items-center justify-center">
      <div className="text-gray-600 text-sm">Loading AI assistant...</div>
    </div>
  ),
});

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "zeeshan@example.com",
    href: "mailto:zeeshan@example.com",
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "github.com/zeeshanhaider",
    href: "https://github.com",
  },
  {
    icon: Link2,
    label: "LinkedIn",
    value: "linkedin.com/in/zeeshanhaider",
    href: "https://linkedin.com",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <p className="text-[#FCB800] text-sm font-semibold uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Talk to my AI Twin
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Ask anything about my experience, projects, or availability — my AI
            assistant knows it all. Or reach out directly below.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
            <Mic size={14} className="text-[#FCB800]" />
            <span>Supports voice input & text-to-speech</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Chat - takes more space */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <ChatWidget />
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="p-6 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]">
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={14} className="text-[#FCB800]" />
                <p className="text-xs text-gray-500 uppercase tracking-wider">
                  Location
                </p>
              </div>
              <p className="text-white font-medium">Lahore, Pakistan</p>
              <p className="text-gray-500 text-sm mt-1">
                Open to remote opportunities worldwide
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-[#FCB800]/20 bg-[#FCB800]/5">
              <div className="flex items-center gap-2 mb-3">
                <Bot size={16} className="text-[#FCB800]" />
                <p className="text-sm font-semibold text-[#FCB800]">
                  Currently at NAVTTC
                </p>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Building AI-powered tools and agentic workflows. Open to
                collaborations, freelance projects, and full-time AI engineering roles.
              </p>
            </div>

            <div className="space-y-3">
              {links.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-[#1f1f1f] bg-[#0a0a0a] hover:border-[#FCB800]/40 hover:bg-[#FCB800]/5 transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#111] border border-[#1f1f1f] flex items-center justify-center group-hover:border-[#FCB800]/30 transition-colors">
                    <Icon size={15} className="text-[#FCB800]" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">
                      {label}
                    </p>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
