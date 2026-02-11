"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface TerminalLine {
  type: "input" | "output" | "error" | "system" | "bot";
  text: string;
}

/* ── Knowledge Base ── */
const KNOWLEDGE = {
  name: "Exodus Blessed Nyame",
  title: "Aspiring Geospatial Machine Learning & AI Engineer",
  roles: ["Geospatial ML Engineer", "AI Researcher", "Data Scientist"],
  location: "Accra, Ghana",
  phone: "+233 256749988",
  email: "exodusbnyame@gmail.com",
  github: "https://github.com/EBNyame",
  linkedin: "https://linkedin.com/in/exodus-blessed-nyame",
  education: {
    degree: "Bachelor of Science (BSc) – Information Technology",
    school: "University of Ghana",
    period: "2022 – 2026",
    coursework: "Artificial Intelligence, Data Structures & Algorithms, Software Engineering",
  },
  experience: [
    {
      role: "Short Course Tutor",
      org: "University of Ghana",
      period: "2024 – Present",
      details: "Taught over 20+ students fundamental IT concepts and Microsoft Office Suite. Delivered practical training to help beginners understand technology.",
    },
  ],
  skills: {
    "Machine Learning & AI": ["Model Training & Optimization", "Deep Learning", "Data-driven Problem Solving", "AI Concepts"],
    "Data Science": ["Data Cleaning & Preprocessing", "Exploratory Data Analysis (EDA)", "Data Visualization", "Real-world Datasets"],
    "Geospatial (Aspiring Focus)": ["Location-based Analysis", "Spatial Data Understanding", "Geospatial ML/AI Applications"],
    "Languages & Tools": ["Python", "Git & GitHub", "Linux (Ubuntu)", "VS Code", "Jupyter Notebook"],
  },
  projects: [
    { name: "Exploratory Data Analysis (EDA)", desc: "In-depth analysis using Python libraries like Pandas and Matplotlib.", tags: "Data Science, Python, Visualization" },
    { name: "ML Model Implementations", desc: "Beginner-friendly implementations of machine learning algorithms.", tags: "Machine Learning, Scikit-Learn, Algorithms" },
    { name: "Geospatial Analysis Tool (WIP)", desc: "Upcoming tool for analyzing location-based data.", tags: "Geospatial, AI, Mapping" },
  ],
  about: "An aspiring Geospatial Machine Learning and AI Engineer with a strong interest in using data to solve real-world problems—especially those related to location-based data, mapping, and societal development.",
  availability: "Open to internships, entry-level roles, and research opportunities.",
};

const BOT_NAME = "NEXUS";
const BOT_MOOD = ["⚡ Feeling electric today!", "🚀 Running at full thrust!", "🧠 Neural networks firing!", "🌌 Vibing in the cosmos!", "💫 Sparkling with ideas!"];

/* ── Bot Response Engine ── */
function getBotResponse(query: string): string[] {
  const q = query.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|yo|sup|what'?s up|greetings)/.test(q)) {
    const mood = BOT_MOOD[Math.floor(Math.random() * BOT_MOOD.length)];
    return [
      `👋 Hey there! I'm ${BOT_NAME}, Exodus's AI co-pilot!`,
      mood,
      `Ask me anything — I know all his secrets 😏`,
    ];
  }

  // Bot identity
  if (/your name|who are you|what are you|nexus/.test(q)) {
    return [
      `🤖 I'm ${BOT_NAME} — Neural EXploration Utility System`,
      `Version: 2.0 | Status: Online | Mood: ${BOT_MOOD[Math.floor(Math.random() * BOT_MOOD.length)]}`,
      `I'm Exodus's personal AI assistant, built right into this portfolio!`,
      `I know everything about him — try me! 😎`,
    ];
  }

  // Fun / Easter eggs
  if (/joke|funny|laugh|lol/.test(q)) {
    const jokes = [
      [`😄 Why do programmers prefer dark mode?`, `Because light attracts bugs! 🪲`],
      [`😄 Why did the ML model go to therapy?`, `It had too many biases! 🧠`],
      [`😄 What's a geospatial engineer's favorite music?`, `Map-le Leaf Rag! 🗺️🎵`],
      [`😄 Why don't data scientists ever get lost?`, `They always know their coordinates! 📍`],
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  if (/thank|thanks|thx/.test(q)) {
    return [`🙏 You're welcome! ${BOT_NAME} is always happy to help!`, `Come back anytime — I don't need sleep 😄⚡`];
  }

  if (/how are you|how('s| is) it going|mood|feeling/.test(q)) {
    return [
      `${BOT_MOOD[Math.floor(Math.random() * BOT_MOOD.length)]}`,
      `Thanks for asking! I'm just a bunch of code, but I appreciate the love 💙`,
    ];
  }

  if (/age|old|when.*born|birthday/.test(q)) {
    return [`🎂 I was born in 2026, so I'm pretty fresh!`, `But Exodus? He's a University of Ghana student (2022-2026) — you do the math! 📐`];
  }

  if (/cool|awesome|nice|great|wow|amazing|impressive/.test(q)) {
    return [`😊 Aww, thanks! I'll pass the compliment to Exodus!`, `He built this whole portfolio, after all! 🚀`];
  }

  if (/bye|goodbye|see you|later|exit|quit/.test(q)) {
    return [`👋 See you later, space traveler!`, `${BOT_NAME} will be right here if you need me! 🌌`];
  }

  // Name / Who is Exodus
  if (/who (is|are) (he|exodus)|about (him|exodus)|tell me about (him|exodus)|introduce/.test(q)) {
    return [
      `🧑‍💻 Let me introduce the legend himself:`,
      `  Name: ${KNOWLEDGE.name}`,
      `  ${KNOWLEDGE.about}`,
      `  📍 Based in ${KNOWLEDGE.location}`,
      `  🎓 ${KNOWLEDGE.education.degree} @ ${KNOWLEDGE.education.school}`,
      `  📅 ${KNOWLEDGE.education.period}`,
      `Pretty impressive, right? 😏`,
    ];
  }

  // Skills
  if (/skill|what (can|does)|tech|stack|tools|language|python|programming/.test(q)) {
    const lines = [`⚡ Exodus's arsenal of skills (${BOT_NAME} approved!):`];
    Object.entries(KNOWLEDGE.skills).forEach(([cat, items]) => {
      lines.push(`  📂 ${cat}: ${items.join(", ")}`);
    });
    lines.push(`Not bad for a rising star, huh? 🌟`);
    return lines;
  }

  // Projects
  if (/project|work|portfolio|built|build|made|create/.test(q)) {
    const lines = [`🚀 Featured Projects:`];
    KNOWLEDGE.projects.forEach((p) => {
      lines.push(`  ▸ ${p.name} — ${p.desc}`);
      lines.push(`    Tags: ${p.tags}`);
    });
    return lines;
  }

  // Education
  if (/education|school|university|degree|study|college|academic/.test(q)) {
    return [
      `🎓 Education:`,
      `  ${KNOWLEDGE.education.degree}`,
      `  ${KNOWLEDGE.education.school} (${KNOWLEDGE.education.period})`,
      `  Coursework: ${KNOWLEDGE.education.coursework}`,
    ];
  }

  // Experience
  if (/experience|work history|job|career|tutor/.test(q)) {
    const lines = [`💼 Experience:`];
    KNOWLEDGE.experience.forEach((e) => {
      lines.push(`  ▸ ${e.role} @ ${e.org} (${e.period})`);
      lines.push(`    ${e.details}`);
    });
    return lines;
  }

  // Contact
  if (/contact|email|phone|reach|hire|connect|linkedin|github|social/.test(q)) {
    return [
      `📬 Contact Information:`,
      `  ✉️  ${KNOWLEDGE.email}`,
      `  📱 ${KNOWLEDGE.phone}`,
      `  🐙 GitHub: ${KNOWLEDGE.github}`,
      `  💼 LinkedIn: ${KNOWLEDGE.linkedin}`,
      `  📍 ${KNOWLEDGE.location}`,
      ``,
      `${KNOWLEDGE.availability}`,
    ];
  }

  // Location
  if (/where|location|based|live|country|city|ghana|accra/.test(q)) {
    return [`📍 Exodus is based in ${KNOWLEDGE.location}.`];
  }

  // Availability / Hiring
  if (/available|hire|hiring|intern|opportunity|open|role|job/.test(q)) {
    return [
      `✅ ${KNOWLEDGE.availability}`,
      `  ✉️  ${KNOWLEDGE.email}`,
      `  💼 ${KNOWLEDGE.linkedin}`,
    ];
  }

  // AI / ML / Geospatial specific
  if (/ai|machine learning|ml|deep learning|geospatial|geo|spatial|mapping/.test(q)) {
    return [
      `🤖 Exodus specializes in:`,
      `  ▸ Machine Learning & AI: ${KNOWLEDGE.skills["Machine Learning & AI"].join(", ")}`,
      `  ▸ Geospatial: ${KNOWLEDGE.skills["Geospatial (Aspiring Focus)"].join(", ")}`,
      `  ▸ Currently building a Geospatial Analysis Tool for location-based data`,
    ];
  }

  // Navigation commands (keep backward compat)
  const navMap: Record<string, string> = { home: "", about: "about", skills: "skills", projects: "projects", contact: "contact", experience: "experience" };
  if (navMap[q] !== undefined) {
    setTimeout(() => {
      if (navMap[q] === "") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.getElementById(navMap[q])?.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
    return [`🔗 Navigating to ${q}...`];
  }

  // Help
  if (/help|command|what can you do/.test(q)) {
    return [
      `🤖 Hey! I'm ${BOT_NAME}. Here's what I can do:`,
      ``,
      `  💬 Chat with me:`,
      `    "hi" — Say hello!`,
      `    "who are you?" — Learn about me`,
      `    "tell me a joke" — I'm hilarious 😄`,
      ``,
      `  🧑‍💻 About Exodus:`,
      `    "Who is Exodus?" — Full intro`,
      `    "skills" — His tech stack`,
      `    "projects" — What he's built`,
      `    "education" — Academic background`,
      `    "experience" — Work history`,
      `    "contact" — How to reach him`,
      `    "hire" — Availability`,
      ``,
      `  🧭 Navigate:`,
      `    home, about, skills, projects, contact`,
    ];
  }

  // Fallback
  return [
    `🤔 Hmm, ${BOT_NAME} doesn't quite get that one!`,
    `Try asking about Exodus's skills, projects, or education.`,
    `Or type 'help' to see everything I can do! 💡`,
  ];
}

/* ── Navigation Commands ── */
const SECTIONS = ["home", "about", "skills", "projects", "contact", "experience"];

export function TerminalBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "system", text: `${BOT_NAME} v2.0 — Neural EXploration Utility System` },
    { type: "bot", text: `🤖 Hey! I'm ${BOT_NAME}, Exodus's AI co-pilot!` },
    { type: "bot", text: "I know everything about him — skills, projects, you name it!" },
    { type: "system", text: "Type 'help' to see my powers ⚡" },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idleTimer = useRef<NodeJS.Timeout | null>(null);

  // Reset idle timer on any activity
  const resetIdleTimer = () => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setIsOpen(false);
    }, 15000); // Auto-close after 15s of no use
  };

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      resetIdleTimer();
    } else {
      if (idleTimer.current) clearTimeout(idleTimer.current);
    }
    return () => { if (idleTimer.current) clearTimeout(idleTimer.current); };
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  const handleCommand = (cmd: string) => {
    if (!cmd.trim()) return;

    const newLines: TerminalLine[] = [...lines, { type: "input", text: `$ ${cmd}` }];

    if (cmd.trim().toLowerCase() === "clear") {
      setLines([{ type: "system", text: "Terminal cleared." }]);
      setInput("");
      return;
    }

    setLines(newLines);
    setInput("");
    setIsTyping(true);
    setShowSuggestions(false);
    resetIdleTimer();

    // Simulate "thinking" delay
    setTimeout(() => {
      const responses = getBotResponse(cmd);
      const botLines: TerminalLine[] = responses.map((text) => ({ type: "bot", text }));
      setLines((prev) => [...prev, ...botLines]);
      setIsTyping(false);
    }, 400 + Math.random() * 400);
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-[#2F3C7E] to-[#5B6ABF] text-white shadow-[0_0_30px_rgba(47,60,126,0.5)] hover:shadow-[0_0_40px_rgba(91,106,191,0.7)] transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X size={22} /> : <Bot size={22} />}
      </motion.button>

      {/* Terminal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-36 md:bottom-24 right-3 md:right-6 left-3 md:left-auto z-50 md:w-[420px] rounded-2xl overflow-hidden border border-[#2F3C7E]/40 shadow-[0_0_40px_rgba(47,60,126,0.3)]"
          >
            {/* Title Bar */}
            <div className="flex items-center gap-2 bg-[#0a0e1a] px-4 py-3 border-b border-[#2F3C7E]/30">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 ml-2">
                <Bot size={14} className="text-[#5B6ABF]" />
                <span className="text-xs text-zinc-400 font-mono">{BOT_NAME} — AI Co-Pilot</span>
              </div>
            </div>

            {/* Terminal Body */}
            <div
              ref={scrollRef}
              className="bg-[#060a14]/95 backdrop-blur-xl px-4 py-3 h-[260px] md:h-[320px] overflow-y-auto font-mono text-xs leading-relaxed"
            >
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className={`mb-0.5 ${
                    line.type === "input"
                      ? "text-white"
                      : line.type === "error"
                      ? "text-red-400"
                      : line.type === "system"
                      ? "text-zinc-600"
                      : line.type === "bot"
                      ? "text-[#8B9AD8]"
                      : "text-green-400"
                  }`}
                >
                  {line.text}
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[#5B6ABF] flex items-center gap-1"
                >
                  <span className="animate-pulse">●</span>
                  <span className="animate-pulse" style={{ animationDelay: "0.2s" }}>●</span>
                  <span className="animate-pulse" style={{ animationDelay: "0.4s" }}>●</span>
                  <span className="ml-2 text-zinc-600">{BOT_NAME} is thinking...</span>
                </motion.div>
              )}

              {/* Suggested prompts */}
              {showSuggestions && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap gap-1.5 mt-2 mb-1"
                >
                  {[
                    "Who is Exodus?",
                    "Show skills",
                    "Projects",
                    "Contact info",
                    "Tell me a joke",
                    "Is he available?",
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleCommand(prompt)}
                      className="px-2.5 py-1 text-[10px] font-mono rounded-lg border border-[#2F3C7E]/30 bg-[#2F3C7E]/10 text-[#8B9AD8] hover:bg-[#2F3C7E]/25 hover:text-white hover:border-[#5B6ABF]/50 transition-all cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </motion.div>
              )}

              {/* Input Line */}
              <div className="flex items-center gap-2 mt-1">
                <ChevronRight size={12} className="text-[#5B6ABF] flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => { setInput(e.target.value); resetIdleTimer(); }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCommand(input);
                  }}
                  className="flex-1 bg-transparent text-white outline-none caret-[#5B6ABF] placeholder-zinc-700"
                  placeholder="ask me anything..."
                  spellCheck={false}
                  autoComplete="off"
                  disabled={isTyping}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
