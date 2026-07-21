import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";

const allSections = [
  { id: "hero", label: "Home", color: "#6366f1" },
  { id: "about", label: "About", color: "#8b5cf6" },
  { id: "work", label: "Work", color: "#6366f1" },
  ...projects.map(p => ({ id: p.id, label: p.title, color: p.accentColor })),
  { id: "process", label: "Process", color: "#6366f1" },
  { id: "contact", label: "Contact", color: "#6366f1" },
];

export default function SideNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [hoveredDot, setHoveredDot] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;
      const documentH = document.documentElement.scrollHeight;
      const mid = scrollY + windowH * 0.45;

      // Force active section to the last one when scrolled to the very bottom
      if (scrollY + windowH >= documentH - 10) {
        setActiveSection(allSections[allSections.length - 1].id);
        return;
      }

      setActiveSection((prevActive) => {
        let newActiveSection = "hero";
        for (let i = allSections.length - 1; i >= 0; i--) {
          const el = document.getElementById(allSections[i].id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const absoluteTop = rect.top + scrollY;

          // Add hysteresis buffer to prevent vibration/flickering at boundaries
          const isCurrent = allSections[i].id === prevActive;
          const threshold = isCurrent ? absoluteTop - 15 : absoluteTop;

          if (mid >= threshold) {
            newActiveSection = allSections[i].id;
            break;
          }
        }
        return newActiveSection;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const activeColor = allSections.find(s => s.id === activeSection)?.color ?? "#6366f1";

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-2.5 items-center w-5">
      {allSections.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <div key={section.id} className="relative flex items-center justify-center w-full">
            {/* Label tooltip */}
            <AnimatePresence>
              {hoveredDot === section.id && (
                <motion.div
                  initial={{ opacity: 0, x: 8, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-6 whitespace-nowrap text-xs font-mono text-white/70 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10"
                >
                  {section.label}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dot */}
            <button
              onClick={() => scrollTo(section.id)}
              onMouseEnter={() => setHoveredDot(section.id)}
              onMouseLeave={() => setHoveredDot(null)}
              className="relative flex items-center justify-center w-5 h-[6px] before:content-[''] before:absolute before:w-8 before:h-8 before:rounded-full focus:outline-none"
              aria-label={`Scroll to ${section.label}`}
            >
              <motion.div
                animate={{
                  width: isActive ? 20 : 6,
                  height: isActive ? 6 : 6,
                  borderRadius: isActive ? 3 : 3,
                  backgroundColor: isActive ? activeColor : "rgba(255,255,255,0.2)",
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ backgroundColor: activeColor, opacity: 0.8 }}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}

