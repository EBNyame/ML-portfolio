"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "../ui/SpotlightCard";

const skills = [
  {
    category: "Machine Learning & AI",
    items: [
      "Model Training & Optimization",
      "Deep Learning",
      "Data-driven Problem Solving",
      "AI Concepts",
    ],
  },
  {
    category: "Data Science",
    items: [
      "Data Cleaning & Preprocessing",
      "Exploratory Data Analysis (EDA)",
      "Data Visualization",
      "Real-world Datasets",
    ],
  },
  {
    category: "Geospatial (Aspiring Focus)",
    items: [
      "Location-based Analysis",
      "Spatial Data Understanding",
      "Geospatial ML/AI Applications",
    ],
  },
  {
    category: "Languages & Tools",
    items: [
      "Python",
      "Git & GitHub",
      "Linux (Ubuntu)",
      "VS Code",
      "Jupyter Notebook",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
} satisfies import("framer-motion").Variants;

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6 md:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-12 text-center font-mono">
            {"<CoreSkills />"}
          </h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skills.map((skillGroup) => (
              <motion.div
                key={skillGroup.category}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
              >
                <SpotlightCard className="h-full bg-white/[0.03] backdrop-blur-md p-6 border-white/10">
                  <h3 className="text-xl font-semibold text-white mb-4 h-14 flex items-center font-mono">
                    {skillGroup.category}
                  </h3>
                  <ul className="space-y-2">
                    {skillGroup.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start text-zinc-400 text-sm font-mono"
                      >
                        <span className="mr-2 text-white">{">"}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
