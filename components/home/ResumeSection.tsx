"use client";

import { motion } from "framer-motion";
import {
  Download,
  GraduationCap,
  Briefcase,
  Award,
  Code2,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
} from "lucide-react";
import resumeData from "@/data/resume.json";

const skillGroups = [
  { label: "Languages",    skills: resumeData.skills.languages },
  { label: "Web",          skills: resumeData.skills.web },
  { label: "AI / ML",      skills: resumeData.skills.ai_ml },
  { label: "ML / DL",      skills: resumeData.skills.ml_dl },
  { label: "Tools",        skills: resumeData.skills.tools },
];

export default function ResumeSection() {
  return (
    <section className="py-24 border-t border-[#111]" id="resume">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-[#FCB800] text-sm font-semibold uppercase tracking-widest mb-3">
              Curriculum Vitae
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Resume
            </h2>
            <p className="text-gray-500 mt-2 max-w-md">
              BSCS student at Punjab University · AI Engineer at NAVTTC
            </p>
          </div>

          {/* Download CTA */}
          <a
            href="/zeeshan-resume.pdf"
            download="Zeeshan Haider Resume.pdf"
            className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#FCB800] text-black font-bold rounded-xl hover:bg-[#e5a800] transition-all duration-200 hover:scale-105 shadow-lg shadow-[#FCB800]/20 self-start"
          >
            <Download size={18} className="group-hover:animate-bounce" />
            Download PDF
          </a>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* ── LEFT COLUMN ── */}
          <div className="space-y-6">

            {/* Contact card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-5 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]"
            >
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-4 font-semibold">
                Contact
              </h3>
              <div className="space-y-3">
                {[
                  { icon: Phone, value: resumeData.phone,  href: `tel:${resumeData.phone}` },
                  { icon: Mail,  value: resumeData.email,  href: `mailto:${resumeData.email}` },
                  { icon: MapPin,value: resumeData.location, href: undefined },
                ].map(({ icon: Icon, value, href }) => (
                  <div key={value} className="flex items-start gap-3">
                    <Icon size={13} className="text-[#FCB800] mt-0.5 flex-shrink-0" />
                    {href ? (
                      <a href={href} className="text-gray-400 text-sm hover:text-[#FCB800] transition-colors break-all">
                        {value}
                      </a>
                    ) : (
                      <span className="text-gray-400 text-sm">{value}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-5 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]"
            >
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-4 font-semibold flex items-center gap-2">
                <GraduationCap size={13} className="text-[#FCB800]" /> Education
              </h3>
              <div className="space-y-5">
                {resumeData.education.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-[#FCB800]/30 pl-3">
                    <p className="text-white text-sm font-semibold leading-tight">{edu.degree}</p>
                    <p className="text-[#FCB800] text-xs mt-0.5">{edu.institution}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{edu.period} · {edu.status}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="p-5 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]"
            >
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-4 font-semibold flex items-center gap-2">
                <Award size={13} className="text-[#FCB800]" /> Certifications
              </h3>
              <div className="space-y-2">
                {resumeData.certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-2">
                    <CheckCircle size={12} className="text-[#FCB800] flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-5 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]"
            >
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-4 font-semibold">
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {resumeData.softSkills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-full border border-[#1f1f1f] text-gray-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN (2 cols wide) ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl border border-[#FCB800]/20 bg-[#FCB800]/5"
            >
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-5 font-semibold flex items-center gap-2">
                <Briefcase size={13} className="text-[#FCB800]" /> Experience
              </h3>
              {resumeData.experience.map((exp) => (
                <div key={exp.company}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <div>
                      <p className="text-white font-bold">{exp.role}</p>
                      <p className="text-[#FCB800] text-sm font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-[#111] px-3 py-1 rounded-full border border-[#1f1f1f] self-start sm:self-auto">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">{exp.description}</p>
                  <ul className="space-y-1.5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-gray-500">
                        <span className="text-[#FCB800] mt-0.5 flex-shrink-0">›</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>

            {/* Tech Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]"
            >
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-5 font-semibold flex items-center gap-2">
                <Code2 size={13} className="text-[#FCB800]" /> Technical Skills
              </h3>
              <div className="space-y-4">
                {skillGroups.map((group) => (
                  <div key={group.label}>
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-3 py-1 rounded-full border border-[#1f1f1f] bg-[#111] text-gray-300 hover:border-[#FCB800]/40 hover:text-[#FCB800] transition-all"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Profile summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="p-6 rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a]"
            >
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-4 font-semibold">
                Profile
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{resumeData.summary}</p>
            </motion.div>

            {/* View full PDF */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center justify-between p-4 rounded-xl border border-[#1f1f1f] bg-[#0a0a0a]"
            >
              <div>
                <p className="text-white text-sm font-semibold">Full Resume (PDF)</p>
                <p className="text-gray-600 text-xs">Zeeshan Haider Resume · 1 page</p>
              </div>
              <div className="flex gap-2">
                <a
                  href="/zeeshan-resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#1f1f1f] text-gray-400 text-sm hover:text-white hover:border-white/20 transition-all"
                >
                  <ExternalLink size={13} /> View
                </a>
                <a
                  href="/zeeshan-resume.pdf"
                  download="Zeeshan Haider Resume.pdf"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FCB800] text-black text-sm font-semibold hover:bg-[#e5a800] transition-all"
                >
                  <Download size={13} /> Download
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
