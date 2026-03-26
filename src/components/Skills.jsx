import { motion } from "framer-motion";
import { skillCategories } from "../data/skills";

const ease = [0.25, 0.46, 0.45, 0.94];

/* Split skills into two rows */
const allSkills = skillCategories.flatMap((cat) => cat.skills);
const mid = Math.ceil(allSkills.length / 2);
const row1 = allSkills.slice(0, mid);
const row2 = allSkills.slice(mid);

/* Single skill card */
function SkillCard({ skill }) {
  const Icon = skill.icon;
  return (
    <div
      className="flex-shrink-0 flex flex-col items-center justify-center gap-4 p-6 w-40 md:w-48 h-36 md:h-44 rounded-2xl bg-dark-800/60 border border-glass-border hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 cursor-default group"
    >
      <div
        className="w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-inner"
        style={{ background: `${skill.color}15` }}
      >
        <Icon
          className="text-4xl md:text-5xl transition-transform duration-300 group-hover:scale-110"
          style={{ color: skill.color }}
        />
      </div>
      <span className="text-sm md:text-base text-gray-400 text-center font-medium whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );
}

/* Scrolling row — duplicates items grouped logically for seamless loop */
function ScrollRow({ skills, direction = "left", duration = 40 }) {
  return (
    <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] hover:[&>div]:[animation-play-state:paused]">
      <div
        className="flex w-max"
        style={{
          animation: `scroll-${direction} ${duration}s linear infinite`,
        }}
      >
        {/* Render two identical groups side by side. pr-6 ensures the trailing gap matches inner gaps */}
        {[0, 1].map((groupIndex) => (
          <div key={groupIndex} className="flex gap-6 pr-6">
            {skills.map((skill, i) => (
              <SkillCard key={`${skill.name}-${i}`} skill={skill} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 overflow-hidden relative">
      {/* Title wrapper: stays aligned to max-w-6xl */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="text-gray-400 text-center text-sm italic mb-2">
            My Toolbox & Technologies
          </p>
          <h2 className="section-heading text-center">
            Tech{" "}
            <span className="gradient-text">Stack</span>
          </h2>
          <div className="section-divider mx-auto" />
        </motion.div>
      </div>

      {/* Marquee Wrapper: Breaks out of max-w-6xl and spans 100vw */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease }}
        className="w-full relative flex flex-col gap-6"
      >
        {/* Row 1 — scrolls left */}
        <ScrollRow skills={row1} direction="left" duration={45} />

        {/* Row 2 — scrolls right */}
        <ScrollRow skills={row2} direction="right" duration={45} />
      </motion.div>
    </section>
  );
}
