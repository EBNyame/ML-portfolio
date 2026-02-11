"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="relative py-20 px-6 md:px-12">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-12 border-l-4 border-white pl-4 font-mono">
            About Me
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
            {/* Text side */}
            <div className="space-y-6 text-zinc-400 leading-relaxed text-base md:text-lg font-light order-2 md:order-1">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                I am an aspiring{" "}
                <strong className="text-white font-normal">
                  Geospatial Machine Learning and AI Engineer
                </strong>{" "}
                with a strong interest in using data to solve real‑world problems—especially
                those related to location‑based data, mapping, and
                societal development.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Currently pursuing a{" "}
                <strong className="text-white font-normal">
                  BSc in Information Technology
                </strong>{" "}
                at the University of Ghana (2022–2026).
              </motion.p>
            </div>

            {/* Image side */}
            <motion.div
              className="relative order-1 md:order-2"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <motion.div
                className="relative w-full aspect-[3/4] max-w-[320px] mx-auto rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl shadow-black/40"
                whileHover={{ rotate: -2, scale: 1.03, transition: { duration: 0.3 } }}
              >
                <div className="absolute -inset-1 bg-gradient-to-tr from-[#2F3C7E]/20 to-transparent rounded-2xl blur-sm" />
                <Image
                  src="/assets/telegram-cloud-photo-size-4-5787477988122234739-y.jpg"
                  alt="Exodus Nyame — standing portrait"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 80vw, 40vw"
                />
              </motion.div>

              {/* Decorative glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#2F3C7E]/15 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
