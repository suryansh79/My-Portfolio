import { motion, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaEye } from "react-icons/fa";

/* ===== DATA ===== */
const certificates = [
  {
    title: "Oracle Certified Foundations Associate",
    desc: "Completed Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    image: "/foundations.png",
    link: "https://drive.google.com/file/d/1MLst7xG-hNh3vwSQ4ofo6xsNbSECAr_K/view?usp=drive_link",
  },
  {
    title: "Oracle Certified Associate",
    desc: "Completed Oracle Cloud Infrastructure 2025 Certified Architect Associate",
    image: "/Associate.png",
    link: "https://drive.google.com/file/d/1wRupNiM4Scc-0KR2rqaYQndsydLg2Eqx/view?usp=drive_link",
  },
  {
    title: "Oracle Certified Professional",
    desc: "Completed Oracle Cloud Infrastructure 2025 Generative AI Certified Professional",
    image: "/Professional.png",
    link: "https://drive.google.com/file/d/1p_R1CWbSyC8nhgo3dYYCU93mkyjM8jOL/view?usp=sharing",
  },
  {
    title: "Prompt Engineering",
    desc: "ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM",
    image: "/Prompt.png",
    link: "https://drive.google.com/file/d/1QxbA-5Y0lnInn8SNAQlQljCWnjwUpTSi/view?usp=sharing",
  },
  {
    title: "Computational Theory",
    desc: "Language Principle & Finite Automata Theory",
    image: "/Computational.png",
    link: "https://drive.google.com/file/d/1oMCmQ-TOEnYl-UD-HsvaJ7O7NOYyp4q6/view?usp=sharing",
  },
  {
    title: "ChatGPT Made Easy",
    desc: "AI Essentials for Beginners",
    image: "/AI.png",
    link: "https://drive.google.com/file/d/1eIaMSEsTXm9AdX6kSbKFOEEsV4fEET-v/view?usp=sharing",
  },
];

/* ===== TILT CARD ===== */
function TiltCard({ cert }) {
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
        className="bg-[#e5e5e5] rounded-xl overflow-hidden shadow-lg group transition"
      >
        {/* IMAGE */}
        <img
          src={cert.image}
          className="w-full h-[160px] object-cover"
        />

        {/* TITLE */}
        <div className="bg-yellow-400 px-4 py-2 font-bold text-black text-sm">
          {cert.title}
        </div>

        {/* CONTENT */}
        <div className="p-4 text-black text-sm">
          <p className="mb-4">{cert.desc}</p>

          {/* 🔥 VIEW BUTTON */}
          {cert.link ? (
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm hover:bg-gray-800"
            >
              <FaEye /> View
            </a>
          ) : (
            <span className="bg-black/50 text-gray-400 px-4 py-2 rounded-md flex items-center gap-2 text-sm cursor-not-allowed">
              <FaEye /> No Link
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ===== MAIN ===== */
export default function Certifications() {
  return (
    <section id="certification" className="py-24 px-6 bg-gradient-to-b from-[#1a0933] to-black text-white">
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <h2 className="text-4xl font-bold text-center mb-14">
          📜 Certifications <span className="text-yellow-400">Earned</span>
        </h2>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certificates.map((c, i) => (
            <TiltCard key={i} cert={c} />
          ))}
        </div>

      </div>
    </section>
  );
}