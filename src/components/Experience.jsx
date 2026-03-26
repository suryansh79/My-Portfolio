import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const ease = [0.25, 0.46, 0.45, 0.94];

const experiences = [
  {
    title: "Infosys Springboard Training Program",
    company: "Infosys",
    period: "Feb 2026 - Present",
  },
  {
    title: "Summer Training in UI/UX with Figma",
    company: "Lovely Professional University",
    period: "June 2025 - July 2025",
  },
  {
    title: "Event Management Intern",
    company: "Youth Foundation",
    period: "June 2022 - August 2022",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
        >
          <h2 className="section-heading flex items-center justify-center gap-3">
            <FaBriefcase className="text-2xl text-primary-light" />
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - blue */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[3px] md:-translate-x-1/2 bg-gradient-to-b from-blue-500 via-blue-600 to-blue-500/30 rounded-full" />

          {experiences.map((item, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={item.title + item.company}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.15, ease }}
                className={`relative flex items-start mb-12 md:mb-16 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
              >
                {/* Orange Dot on timeline */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-dark-800 border-[3px] border-orange-400 flex items-center justify-center z-10 shadow-[0_0_12px_rgba(251,146,60,0.3)]">
                  <FaBriefcase className="text-orange-400 text-sm" />
                </div>

                {/* Card */}
                <div
                  className={`ml-20 md:ml-0 md:w-[calc(50%-3rem)] ${isLeft ? "md:pr-0 md:mr-auto" : "md:pl-0 md:ml-auto"
                    }`}
                >
                  {/* Arrow pointer */}
                  <div
                    className={`hidden md:block absolute top-3 w-0 h-0 ${isLeft
                      ? "right-[calc(50%-2.5rem)] border-l-[10px] border-l-dark-600 border-y-[8px] border-y-transparent border-r-0"
                      : "left-[calc(50%-2.5rem)] border-r-[10px] border-r-dark-600 border-y-[8px] border-y-transparent border-l-0"
                      }`}
                  />

                  <div className="glass rounded-xl p-5 hover:border-blue-500/30 transition-colors duration-300 card-glow">
                    <h3 className="text-lg font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-orange-400 font-medium mb-1">
                      {item.company}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {item.period}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* View All button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="text-center mt-4"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-glass-border text-gray-300 hover:text-white hover:border-primary/40 transition-all duration-300 text-sm font-medium"
            >
              View All →
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
