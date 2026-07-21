import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const skills = [
  { category: "Design", items: ["UX/UI Design", "Design Systems", "Brand Identity", "Motion Design", "Figma"] },
  { category: "Engineering", items: ["React", "TypeScript", "Node.js", "GraphQL", "WebGL / Three.js"] },
  { category: "Strategy", items: ["Product Strategy", "User Research", "A/B Testing", "Growth Design", "Content Systems"] },
];

const timeline = [
  { year: "2024", role: "Principal Designer & Engineer", company: "Independent" },
  { year: "2022", role: "Lead Product Designer", company: "Stripe" },
  { year: "2020", role: "Senior UX Engineer", company: "Vercel" },
  { year: "2018", role: "Frontend Engineer", company: "Airbnb" },
  { year: "2016", role: "Designer", company: "IDEO" },
];

function SkillCard({ category, items, index }: { category: string; items: string[]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="p-6 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-sm hover:border-white/20 transition-colors duration-300"
    >
      <div className="text-xs font-mono text-white/40 uppercase tracking-widest mb-4">{category}</div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="text-sm text-white/70 px-3 py-1.5 rounded-full bg-white/5 border border-white/8 hover:text-white hover:border-white/20 transition-all duration-200">
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  const { ref: titleRef, inView: titleInView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section id="about" className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Section label */}
      <motion.div
        ref={titleRef}
        initial={{ opacity: 0, x: -20 }}
        animate={titleInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-16"
      >
        <span className="text-xs font-mono text-white/30 uppercase tracking-widest">02 — About</span>
        <div className="flex-1 h-px bg-white/10 max-w-24" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Left: Text */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl font-black leading-tight mb-8 text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            I build things that feel as good as they look.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="space-y-5 text-white/60 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <p>
              I'm Alex — a hybrid designer-engineer who's spent the last 8 years obsessing over
              the intersection of beautiful design and robust engineering. I've shipped products
              used by millions and led design systems that power entire product suites.
            </p>
            <p>
              My approach is rooted in narrative. Every pixel has a purpose, every interaction
              tells a story. I believe the best digital products aren't designed or engineered
              — they're <em className="text-white italic">written</em>.
            </p>
            <p>
              When I'm not coding, I'm probably thinking about typography, obsessing over
              film grain aesthetics, or hiking somewhere with no cell service.
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 space-y-4"
          >
            <div className="text-xs font-mono text-white/30 uppercase tracking-widest mb-6">Career Timeline</div>
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                animate={titleInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center gap-6 group"
              >
                <span className="text-sm font-mono text-white/30 w-12 shrink-0">{item.year}</span>
                <div className="flex-1 flex items-center justify-between py-3 border-b border-white/5 group-hover:border-white/15 transition-colors">
                  <span className="text-sm text-white/80 font-medium">{item.role}</span>
                  <span className="text-sm text-white/40 font-mono">{item.company}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right: Skills */}
        <div className="space-y-4">
          <div className="text-xs font-mono text-white/30 uppercase tracking-widest mb-6">Expertise</div>
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} {...skill} index={i} />
          ))}

          {/* Quote block */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-indigo-900/30 to-purple-900/20 border border-indigo-500/20"
          >
            <p className="text-white/80 text-lg leading-relaxed italic" style={{ fontFamily: "'Playfair Display', serif" }}>
              "Design without engineering is decoration. Engineering without design is infrastructure.
              The magic lives at the boundary."
            </p>
            <div className="mt-4 text-white/40 text-xs font-mono">— Alex Mercer, 2023</div>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
