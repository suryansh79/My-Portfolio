import { motion, useMotionValue, useTransform } from "framer-motion";
import { FaEye, FaCode } from "react-icons/fa";
import { useRef } from "react";

const projects = [
  {
    title: "Real Time Data Pipeline",
    desc: "Real-time data pipeline built using Redis",
    image: "/Redis.png",
    github: "https://github.com/suryansh79/real-time-data-pipeline",
  },
  {
    title: "Security Event Logger and Analyzer",
    desc: "Security Event Logger and Analyzer",
    image: "/Security.png",
    github: "https://github.com/suryansh79/Security-Event-Logger-and-Analyzer-Master",

  },
  {
    title: "Distributed Rate Limiter",
    desc: "Distributed Rate Limiter",
    image: "/Distributed.png",
    github: "https://github.com/suryansh79/distributed-rate-limiter",

  },
  {
    title: "TrendVolt",
    desc: "trendvolt visual vogue hub",
    image: "/TrendVolt.png",
    github: "https://github.com/suryansh79/trendvolt-visual-vogue-hub-main",

  },
  {
    title: "AI Resume ATS",
    desc: "AI Resume ATS",
    image: "/ATS.png",
    github: "https://github.com/suryansh79/ai-resume-ats",
  },
];

/* 🔥 CARD WITH CURSOR TILT */
function TiltCard({ project }) {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [10, -10]);
  const rotateY = useTransform(x, [-50, 50], [-10, 10]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const midX = rect.left + rect.width / 2;
    const midY = rect.top + rect.height / 2;

    x.set(e.clientX - midX);
    y.set(e.clientY - midY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: "1000px" }}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="relative rounded-xl overflow-hidden group transition-all duration-300"
      >
        {/* IMAGE */}
        <img
          src={project.image}
          className="w-full h-[220px] object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300"></div>

        {/* HOVER CONTENT */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition duration-300 px-4">

          <h3 className="text-lg font-bold mb-2">{project.title}</h3>
          <p className="text-sm text-gray-300 mb-4">{project.desc}</p>

          <div className="flex gap-4">

            {/* 🔥 VIEW BUTTON */}


            {/* 🔥 CODE BUTTON */}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-800 hover:scale-105 transition"
            >
              <FaCode /> Code
            </a>

          </div>
        </div>

        {/* BOTTOM LABEL */}
        <div className="absolute bottom-0 left-0 w-full bg-yellow-400 text-black font-semibold px-4 py-2 text-lg">
          {project.title}
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#1a0933] to-black text-white">
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <h2 className="text-4xl font-bold text-center mb-14">
          💻 Projects <span className="text-purple-400">Made</span>
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <TiltCard key={i} project={p} />
          ))}
        </div>

      </div>
    </section>
  );
}