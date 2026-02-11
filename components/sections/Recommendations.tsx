"use client";

import { recommendations } from "@/mock";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";



function RecCard({ rec }: { rec: (typeof recommendations)[0] }) {
  return (
    <div className="flex-shrink-0 w-[340px] mx-3">
      <div className="h-full rounded-2xl bg-[#0a0e1a]/80 border border-white/10 backdrop-blur-xl p-5 hover:border-white/20 transition-all">
        <div className="flex items-center gap-3 mb-3">
          <img
            src={rec.avatar}
            alt={rec.name}
            className="w-10 h-10 rounded-full object-cover border-2 flex-shrink-0"
            style={{
              borderColor: rec.color,
              boxShadow: `0 0 12px ${rec.color}30`,
            }}
          />
          <div>
            <h4 className="text-sm font-bold text-white">{rec.name}</h4>
            <p className="text-[11px] text-zinc-500 font-mono">{rec.role}</p>
          </div>
        </div>
        <div className="relative">
          <Quote
            size={14}
            className="absolute -top-0.5 -left-0.5 opacity-20"
            style={{ color: rec.color }}
          />
          <p className="text-[13px] text-zinc-400 leading-relaxed pl-4">
            &ldquo;{rec.quote}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

export function Recommendations() {
  // Split into two rows
  const row1 = recommendations.slice(0, 3);
  const row2 = recommendations.slice(3);

  return (
    <section id="recommendations" className="py-24 overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-14 px-6"
      >
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-3 font-mono">
          What People Are{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2F3C7E] to-[#8B9AD8]">
            Saying
          </span>
        </h2>
        <p className="text-zinc-500 text-sm font-mono">
          Recommendations from peers & mentors
        </p>
      </motion.div>

      {/* Row 1 — scrolls left */}
      <div className="relative mb-5">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#02040a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#02040a] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee-left">
          {[...row1, ...row1, ...row1, ...row1].map((rec, i) => (
            <RecCard key={`r1-${i}`} rec={rec} />
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#02040a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#02040a] to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee-right">
          {[...row2, ...row2, ...row2, ...row2].map((rec, i) => (
            <RecCard key={`r2-${i}`} rec={rec} />
          ))}
        </div>
      </div>
    </section>
  );
}
