"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { FolderOpen, Home, Mail, User, Wrench } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", href: "#", icon: Home, sectionId: "" },
  { name: "About", href: "#about", icon: User, sectionId: "about" },
  { name: "Skills", href: "#skills", icon: Wrench, sectionId: "skills" },
  { name: "Projects", href: "#projects", icon: FolderOpen, sectionId: "projects" },
  { name: "Contact", href: "#contact", icon: Mail, sectionId: "contact" },
];

export function Navbar() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("Home");

  // Track which section is in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    navItems.forEach((item) => {
      if (!item.sectionId) return;
      const el = document.getElementById(item.sectionId);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(item.name);
            }
          });
        },
        { threshold: 0.35 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    // Home detection: if scrolled near top
    const handleScroll = () => {
      if (window.scrollY < 200) setActiveSection("Home");
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Animated gradient rotation
  const gradientAngle = useMotionValue(0);
  const gradientBg = useTransform(
    gradientAngle,
    (angle) =>
      `conic-gradient(from ${angle}deg at 50% 50%,`
      // `conic-gradient(from ${angle}deg at 50% 50%, #2F3C7E, #5B6ABF, #8B9AD8, #2F3C7E)`
    
  );

  useEffect(() => {
    const controls = animate(gradientAngle, 360, {
      duration: 4,
      repeat: Infinity,
      ease: "linear",
    });
    return controls.stop;
  }, [gradientAngle]);

  return (
    <>
      {/* ───── Desktop: side nav (hidden on mobile) ───── */}
      <motion.nav
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-5 top-1/2 -translate-y-1/2 z-50 hidden lg:block"
      >
        {/* Animated rotating gradient border */}
        <motion.div
          className="absolute -inset-[2px] rounded-3xl opacity-70"
          style={{ background: gradientBg }}
        />

        {/* Pulsing outer glow */}
        <div className="absolute -inset-3 rounded-3xl bg-[#2F3C7E]/15 blur-2xl animate-pulse pointer-events-none" />

        {/* Inner container */}
        <div className="relative flex flex-col items-center gap-2 px-3 py-5">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredItem === item.name;
            const isActive = activeSection === item.name;

            return (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 * index, duration: 0.5, ease: "easeOut" }}
                onMouseEnter={() => setHoveredItem(item.name)}
                onMouseLeave={() => setHoveredItem(null)}
                className="relative flex items-center"
              >
                {/* Active/hovered background */}
                {(isActive || isHovered) && (
                  <motion.div
                    layoutId="nav-active-bg"
                    className={`absolute inset-0 rounded-xl ${
                      isActive
                        ? "bg-[#2F3C7E]/35 shadow-[0_0_25px_rgba(91,106,191,0.5)]"
                        : "bg-[#2F3C7E]/20 shadow-[0_0_15px_rgba(91,106,191,0.3)]"
                    }`}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  />
                )}

                {/* Side indicator bar */}
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-gradient-to-b from-[#5B6ABF] to-[#8B9AD8] shadow-[0_0_10px_#5B6ABF]"
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  />
                )}

                {/* Icon */}
                <motion.div
                  className="relative z-10 p-3"
                  animate={{
                    scale: isHovered ? 1.25 : isActive ? 1.1 : 1,
                    color: isActive ? "#8B9AD8" : isHovered ? "#ffffff" : "#71717a",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </motion.div>

                {/* Tooltip */}
                <motion.div
                  initial={false}
                  animate={
                    isHovered
                      ? { opacity: 1, x: 0, scale: 1 }
                      : { opacity: 0, x: -12, scale: 0.8 }
                  }
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="absolute left-full ml-4 pointer-events-none"
                >
                  <div className="relative whitespace-nowrap rounded-xl bg-gradient-to-r from-[#2F3C7E] to-[#3d4e9a] px-4 py-2 text-xs font-bold tracking-wider uppercase text-white shadow-[0_4px_20px_rgba(47,60,126,0.6)]">
                    {item.name}
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 rotate-45 bg-[#2F3C7E]" />
                  </div>
                </motion.div>
              </motion.a>
            );
          })}
        </div>
      </motion.nav>

      {/* ───── Mobile: bottom bar (hidden on desktop) ───── */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 lg:hidden"
      >
        {/* Gradient border */}
        <motion.div
          className="absolute -inset-[2px] rounded-2xl opacity-70"
          style={{ background: gradientBg }}
        />

        {/* Glow */}
        <div className="absolute -inset-3 rounded-2xl bg-[#2F3C7E]/15 blur-xl pointer-events-none" />

        {/* Inner container — horizontal */}
        <div className="relative flex items-center gap-1 px-4 py-2.5 bg-[#0a0e1a]/95 backdrop-blur-xl rounded-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.name;

            return (
              <a
                key={item.name}
                href={item.href}
                className="relative flex flex-col items-center px-3 py-1.5"
              >
                {/* Active background */}
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-active"
                    className="absolute inset-0 rounded-xl bg-[#2F3C7E]/30"
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  />
                )}

                {/* Active top indicator */}
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-dot"
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-1 rounded-full bg-gradient-to-r from-[#5B6ABF] to-[#8B9AD8] shadow-[0_0_8px_#5B6ABF]"
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  />
                )}

                <Icon
                  size={18}
                  strokeWidth={1.8}
                  className={`relative z-10 transition-colors ${
                    isActive ? "text-[#8B9AD8]" : "text-zinc-600"
                  }`}
                />
                <span
                  className={`relative z-10 text-[9px] font-mono mt-0.5 transition-colors ${
                    isActive ? "text-[#8B9AD8]" : "text-zinc-700"
                  }`}
                >
                  {item.name}
                </span>
              </a>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
}
