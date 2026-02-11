"use client";

import { projects } from "@/mock";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { SpotlightCard } from "../ui/SpotlightCard";



export function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-12 text-center font-mono">
            {"<FeaturedProjects />"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <SpotlightCard className="h-full bg-white/[0.03] backdrop-blur-sm border-white/10">
                  <div className="p-6 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white group-hover:text-zinc-300 transition-colors font-mono">
                        {project.title}
                      </h3>
                      {project.isComingSoon && (
                        <span className="px-2 py-1 bg-white/10 text-zinc-300 text-xs rounded-full border border-white/20 font-mono">
                          WIP
                        </span>
                      )}
                    </div>
                    <p className="text-zinc-500 mb-6 flex-grow text-sm leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-white/5 text-zinc-400 text-xs rounded-md font-mono border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 mt-auto">
                      <a
                        href={project.github}
                        className="flex items-center text-sm text-zinc-500 hover:text-white transition-colors font-mono"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        src
                      </a>
                      {!project.isComingSoon && (
                        <a
                          href={project.link}
                          className="flex items-center text-sm text-white hover:text-zinc-300 transition-colors font-mono"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          live
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
