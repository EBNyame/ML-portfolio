"use client";

import { Typewriter } from "@/components/ui/Typewriter";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden text-white flex flex-col items-center justify-center">
      {/* Background is now handled globally */}

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          // className="backdrop-blur-md bg-black/40 p-10 rounded-3xl border border-white/10 shadow-2xl shadow-black/20"
        >
          <motion.h1
            className="text-5xl font-bold tracking-tight sm:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-white via-zinc-200 to-zinc-500 drop-shadow-2xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Exodus Blessed Nyame
          </motion.h1>
          <motion.div
            className="text-xl text-zinc-400 sm:text-2xl font-light tracking-wide h-8 flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <span className="text-zinc-500 font-mono text-lg">{`>`}</span>
            <Typewriter
              words={[
                "Geospatial ML Engineer",
                "AI Researcher",
                "Data Scientist",
              ]}
              className="font-mono text-zinc-200 font-semibold"
            />
          </motion.div>
          <motion.div
            className="mt-8 flex gap-4 justify-center pointer-events-auto"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            <Link
              href="#projects"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition-all hover:bg-zinc-200 hover:scale-105 active:scale-95 shadow-lg shadow-white/10"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:border-white/30 hover:scale-105 active:scale-95"
            >
              Contact Me
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown className="h-6 w-6 text-zinc-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
