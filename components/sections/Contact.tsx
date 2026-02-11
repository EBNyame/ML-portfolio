"use client";

import { contactLinks } from "@/mock";
import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";



export function Contact() {
  return (
    <section id="contact" className="py-20 px-6 md:px-12">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white mb-8 font-mono">
            {"<GetInTouch />"}
          </h2>
          <p className="text-zinc-500 mb-12 max-w-2xl mx-auto leading-relaxed">
            I am open to internships, entry-level roles, and research opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto mb-16">
            {contactLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex flex-col items-center p-6 bg-white/[0.03] backdrop-blur-md rounded-2xl border border-white/10 hover:border-white/30 hover:bg-white/[0.06] transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="p-3 bg-white/5 rounded-full text-zinc-500 mb-4 group-hover:scale-110 group-hover:text-white transition-all">
                  <link.icon className="w-6 h-6" />
                </div>
                <h3 className="text-white font-semibold mb-1 font-mono">
                  {link.label}
                </h3>
                <p className="text-zinc-600 text-sm font-mono">{link.detail}</p>
              </motion.a>
            ))}
          </div>

          <motion.div
            className="flex flex-col md:flex-row justify-center gap-8 text-zinc-600 text-sm font-mono"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4" /> Accra, Ghana
            </div>
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" /> +233 256749988
            </div>
          </motion.div>
        </motion.div>
      </div>

      <footer className="mt-20 pt-8 border-t border-white/5 text-center text-zinc-700 text-sm font-mono">
        <p>
          © {new Date().getFullYear()} Exodus Blessed Nyame. All rights
          reserved.
        </p>
      </footer>
    </section>
  );
}
