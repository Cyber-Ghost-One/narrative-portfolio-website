import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Search, Lightbulb, Layers, Rocket, BarChart2 } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discover",
    description:
      "Deep-dive research into user behaviors, market dynamics, and technical constraints. I don't start designing until I understand what problem we're actually solving.",
    duration: "1–2 weeks",
    outputs: ["User Interviews", "Competitive Analysis", "Problem Statement"],
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Define",
    description:
      "Synthesize research into actionable insights. Map user journeys, establish success metrics, and align stakeholders around a shared north star.",
    duration: "1 week",
    outputs: ["User Journey Maps", "Success Metrics", "Design Principles"],
  },
  {
    icon: Layers,
    number: "03",
    title: "Design",
    description:
      "Rapid ideation, wireframing, and high-fidelity prototyping. I work in tight feedback loops with engineering from day one to avoid expensive late-stage pivots.",
    duration: "2–4 weeks",
    outputs: ["Wireframes", "Design System", "Interactive Prototype"],
  },
  {
    icon: Rocket,
    number: "04",
    title: "Ship",
    description:
      "Production-quality implementation with obsessive attention to performance, accessibility, and edge cases. I write the code, not just the specs.",
    duration: "Ongoing",
    outputs: ["Production Code", "QA Testing", "Documentation"],
  },
  {
    icon: BarChart2,
    number: "05",
    title: "Measure",
    description:
      "Track real-world impact against baseline metrics. Iterate relentlessly based on behavioral data, not opinions. Ship, measure, learn, repeat.",
    duration: "Ongoing",
    outputs: ["Analytics Review", "A/B Tests", "Iteration Plan"],
  },
];

function ProcessStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex gap-6 group"
    >
      {/* Left: number + line */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/60 group-hover:border-white/40 group-hover:text-white transition-all duration-300 shrink-0">
          <Icon size={18} />
        </div>
        {index < steps.length - 1 && (
          <motion.div
            className="w-px flex-1 mt-4 bg-gradient-to-b from-white/15 to-transparent"
            initial={{ scaleY: 0, originY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          />
        )}
      </div>

      {/* Right: content */}
      <div className="flex-1 pb-12">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <span className="text-xs font-mono text-white/30 mr-3">{step.number}</span>
            <span className="text-xl font-bold text-white">{step.title}</span>
          </div>
          <span className="text-xs font-mono text-white/30 border border-white/10 px-2 py-1 rounded-full shrink-0">
            {step.duration}
          </span>
        </div>

        <p className="text-white/55 leading-relaxed mb-4 text-[15px]">{step.description}</p>

        <div className="flex flex-wrap gap-2">
          {step.outputs.map((output) => (
            <span key={output} className="text-xs text-white/40 px-3 py-1 rounded-full bg-white/5 border border-white/8 font-mono">
              ↳ {output}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="process" className="relative py-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest">04 — My Process</span>
          <div className="flex-1 h-px bg-white/10 max-w-24" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl font-black leading-tight text-white mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          How I Work
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/55 text-lg max-w-xl mb-20 leading-relaxed"
        >
          A battle-tested process refined over 8 years and 120+ projects. Structured enough to be
          reliable, flexible enough to adapt to any context.
        </motion.p>

        {/* Steps */}
        <div>
          {steps.map((step, i) => (
            <ProcessStep key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
