"use client";

import { motion } from "framer-motion";
import { Briefcase, Building2, Calendar, GraduationCap } from "lucide-react";

const timeline = [
  {
    type: "education",
    role: "Bachelor of Science (BSc) – Information Technology",
    org: "University of Ghana",
    period: "2022 – 2026",
    icon: GraduationCap,
    color: "#5B6ABF",
    details: [
      "Relevant Coursework: Artificial Intelligence, Data Structures & Algorithms, Software Engineering.",
      "Developing a strong foundation in backend engineering and system design.",
    ],
  },
  {
    type: "experience",
    role: "Short Course Tutor",
    org: "University of Ghana",
    period: "2024 – Present",
    icon: Briefcase,
    color: "#2F3C7E",
    details: [
      "Taught over 20+ students fundamental IT concepts and Microsoft Office Suite.",
      "Delivered practical training to help beginners understand technology.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-3 font-mono">
            {"<Experience & Education />"}
          </h2>
          <p className="text-zinc-500 text-sm font-mono">My journey so far</p>
        </motion.div>

        <div className="relative">
          {/* Center timeline line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#2F3C7E]/50 to-transparent hidden md:block" />

          {timeline.map((item, index) => {
            const Icon = item.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex items-center mb-12 md:mb-16 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:gap-12`}
              >
                {/* Card */}
                <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="relative group"
                  >
                    {/* Glow behind card */}
                    <div
                      className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-xl"
                      style={{ backgroundColor: item.color }}
                    />

                    <div className="relative rounded-2xl bg-[#0a0e1a]/80 border border-white/10 backdrop-blur-xl overflow-hidden group-hover:border-[#2F3C7E]/40 transition-colors">
                      {/* Top accent bar */}
                      <div
                        className="h-1 w-full"
                        style={{
                          background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                        }}
                      />

                      <div className="p-6">
                        {/* Meta row */}
                        <div className={`flex items-center gap-3 mb-4 flex-wrap ${isLeft ? "md:justify-end" : ""}`}>
                          <span
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold border"
                            style={{
                              color: item.color,
                              borderColor: `${item.color}33`,
                              backgroundColor: `${item.color}10`,
                            }}
                          >
                            <Icon size={12} />
                            {item.type}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-zinc-600 font-mono">
                            <Calendar size={12} />
                            {item.period}
                          </span>
                        </div>

                        {/* Role */}
                        <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                          {item.role}
                        </h3>

                        {/* Org */}
                        <div className={`flex items-center gap-2 text-sm text-zinc-400 font-mono mb-5 ${isLeft ? "md:justify-end" : ""}`}>
                          <Building2 size={14} className="text-zinc-600" />
                          {item.org}
                        </div>

                        {/* Details */}
                        <div className="space-y-3">
                          {item.details.map((detail, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.2 + i * 0.1 + 0.3, duration: 0.5 }}
                              className="flex items-start gap-3"
                            >
                              <span
                                className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                                style={{ backgroundColor: item.color }}
                              />
                              <span className="text-sm text-zinc-400 leading-relaxed">
                                {detail}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Center node */}
                <div className="relative z-10 flex-shrink-0 hidden md:flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.2, type: "spring", stiffness: 400, damping: 15 }}
                    className="relative"
                  >
                    {/* Pulse ring */}
                    <div
                      className="absolute -inset-2 rounded-full opacity-20 animate-ping"
                      style={{ backgroundColor: item.color }}
                    />
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-lg"
                      style={{
                        borderColor: item.color,
                        backgroundColor: `${item.color}20`,
                        boxShadow: `0 0 20px ${item.color}40`,
                      }}
                    >
                      <Icon size={18} className="text-white" />
                    </div>
                  </motion.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
