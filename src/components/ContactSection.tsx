import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const socials = [
  { label: "GitHub", href: "#", handle: "@alexmercer", icon: "⬡" },
  { label: "LinkedIn", href: "#", handle: "in/alexmercer", icon: "in" },
  { label: "Dribbble", href: "#", handle: "@alexmercer", icon: "◉" },
  { label: "Email", href: "mailto:alex@alexmercer.co", handle: "alex@alexmercer.co", icon: "✉" },
];

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [formState, setFormState] = useState({ name: "", email: "", message: "", type: "Design" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-indigo-900/20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest">05 — Contact</span>
          <div className="flex-1 h-px bg-white/10 max-w-24" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-6xl font-black leading-none text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Let's Build
              <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 pr-3">
                Something
              </span>
              <br />
              Together.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-white/55 text-lg leading-relaxed mb-10 max-w-md"
            >
              I'm currently available for select freelance projects and full-time opportunities.
              If you have a project in mind, I'd love to hear about it.
            </motion.p>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col gap-4 mb-12"
            >
              <div className="flex items-center gap-3 text-sm">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white/70">Available for new projects</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white/40">
                <MapPin size={14} />
                San Francisco, CA — Remote Worldwide
              </div>
              <div className="flex items-center gap-3 text-sm text-white/40">
                <Clock size={14} />
                Typically responds within 24 hours
              </div>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-3"
            >
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/3 hover:border-white/25 hover:bg-white/8 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center text-sm text-white/60 font-bold group-hover:text-white transition-colors shrink-0">
                    {social.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-white/30">{social.label}</div>
                    <div className="text-sm text-white/70 group-hover:text-white transition-colors truncate">{social.handle}</div>
                  </div>
                  <ArrowUpRight size={12} className="ml-auto text-white/20 group-hover:text-white/60 transition-colors shrink-0" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 rounded-2xl border border-emerald-500/20 bg-emerald-900/10 min-h-64"
              >
                <div className="text-5xl mb-6">🎉</div>
                <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Message Sent!
                </h3>
                <p className="text-white/55">
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-sm space-y-5"
              >
                <div className="text-sm font-mono text-white/30 mb-6 uppercase tracking-widest">Send a Message</div>

                {/* Project type */}
                <div>
                  <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-wider">Project Type</label>
                  <div className="flex gap-2 flex-wrap">
                    {["Design", "Development", "Strategy", "Full-Stack"].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormState(s => ({ ...s, type }))}
                        className={`text-xs px-4 py-2 rounded-full border transition-all duration-200 font-medium ${
                          formState.type === type
                            ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                            : "border-white/15 text-white/50 hover:border-white/30"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-wider">Name</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-wider">Email</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-indigo-500/50 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-semibold text-sm tracking-wide bg-white text-black hover:bg-indigo-100 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Send Message
                  <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
