import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { type Project } from "../data/projects";
import MetricCounter from "./MetricCounter";
import ImageGallery from "./ImageGallery";
import { ArrowUpRight, Tag } from "lucide-react";

interface ProjectCaseStudyProps {
  project: Project;
  index: number;
}

function PullQuote({ text, accentColor }: { text: string; accentColor: string }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  return (
    <motion.blockquote
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="relative my-12 pl-8"
    >
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-full"
        style={{ background: accentColor }}
        initial={{ scaleY: 0, originY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <p
        className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug italic"
        style={{ fontFamily: "'Playfair Display', serif", color: "rgba(255,255,255,0.9)" }}
      >
        {text}
      </p>
    </motion.blockquote>
  );
}

export default function ProjectCaseStudy({ project, index }: ProjectCaseStudyProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "start start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["8%", "0%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [0.4, 1]);

  const { ref: titleRef, inView: titleInView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const { ref: bodyRef, inView: bodyInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: metricsRef, inView: metricsInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const isEven = index % 2 === 0;

  return (
    <article
      ref={sectionRef}
      id={project.id}
      className="relative py-24 md:py-36"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-6 md:left-12 right-6 md:right-12 h-px bg-white/5" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Project header */}
        <div
          ref={titleRef}
          className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-12 md:gap-16 items-start mb-16`}
        >
          {/* Text header */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="text-xs font-mono uppercase tracking-widest" style={{ color: project.accentColor }}>
                {String(index + 1).padStart(2, "0")} — {project.category}
              </span>
              <span className="text-xs font-mono text-white/30">{project.year}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none mb-5 text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {project.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xl text-white/50 leading-relaxed mb-8 max-w-lg"
            >
              {project.subtitle}
            </motion.p>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-medium"
                  style={{
                    background: `${project.accentColor}15`,
                    border: `1px solid ${project.accentColor}30`,
                    color: project.accentColor,
                  }}
                >
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Hero Image */}
          <motion.div
            className="flex-1 relative overflow-hidden rounded-2xl"
            style={{ y: heroY, opacity: heroOpacity }}
          >
            <div className="aspect-video relative overflow-hidden rounded-2xl group">
              <img
                src={project.heroImage}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(135deg, ${project.accentColor}20 0%, transparent 60%)` }}
              />
              {/* View project button overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "rgba(0,0,0,0.4)" }}
              >
                <div
                  className="flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm"
                  style={{ background: project.accentColor, color: "white" }}
                >
                  View Project <ArrowUpRight size={16} />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Pull Quote */}
        <PullQuote text={project.pullQuote} accentColor={project.accentColor} />

        {/* Article body */}
        <div ref={bodyRef} className="grid md:grid-cols-3 gap-10 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={bodyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0 }}
          >
            <div className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: project.accentColor }}>
              Overview
            </div>
            <p className="text-white/65 leading-relaxed text-[15px]">{project.description}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={bodyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <div className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: project.accentColor }}>
              The Challenge
            </div>
            <p className="text-white/65 leading-relaxed text-[15px]">{project.challenge}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={bodyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.24 }}
          >
            <div className="text-xs font-mono uppercase tracking-widest mb-4" style={{ color: project.accentColor }}>
              The Solution
            </div>
            <p className="text-white/65 leading-relaxed text-[15px]">{project.solution}</p>
          </motion.div>
        </div>

        {/* Image Gallery */}
        <div className="mb-16">
          <ImageGallery images={project.galleryImages} accentColor={project.accentColor} />
        </div>

        {/* Key Results */}
        <div ref={metricsRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={metricsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-8"
          >
            <div
              className="text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full"
              style={{ background: `${project.accentColor}15`, color: project.accentColor, border: `1px solid ${project.accentColor}30` }}
            >
              ◎ Key Results
            </div>
            <div className="flex-1 h-px bg-white/5" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.metrics.map((metric, i) => (
              <MetricCounter
                key={metric.label}
                value={metric.value}
                suffix={metric.suffix}
                prefix={metric.prefix}
                label={metric.label}
                accentColor={project.accentColor}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
