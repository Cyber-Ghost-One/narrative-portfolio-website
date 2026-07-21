import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { projects } from "../data/projects";
import ProjectCaseStudy from "./ProjectCaseStudy";

export default function WorkSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="work" className="relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-24 pb-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest">03 — Selected Work</span>
          <div className="flex-1 h-px bg-white/10 max-w-24" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-6xl font-black leading-tight text-white mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Case Studies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/50 text-lg max-w-xl"
        >
          A curated selection of projects that showcase the breadth of my work — from zero-to-one product
          design to complex enterprise systems.
        </motion.p>
      </div>

      {/* Projects */}
      {projects.map((project, i) => (
        <ProjectCaseStudy key={project.id} project={project} index={i} />
      ))}
    </section>
  );
}
