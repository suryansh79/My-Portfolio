import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import heroImg from "../assets/hero.png";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-gradient-to-b from-[#1a0933] to-black text-white">
      <div className="max-w-5xl mx-auto">

        {/* ===== HEADING ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold flex justify-center items-center gap-3">
            <FaGraduationCap />
            My <span className="text-purple-400">Education</span>
          </h2>

          <p className="text-green-300 mt-4">
            Education is the training of the mind to think.
          </p>
        </motion.div>

        {/* ===== TIMELINE ===== */}
        <div className="relative">

          {/* vertical line */}
          <div className="absolute left-1/2 top-0 w-[2px] h-full bg-white/10 transform -translate-x-1/2"></div>

          {/* ===== ITEM 1 ===== */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center mb-16"
          >
            {/* LEFT CARD */}
            <div className="w-1/2 pr-8 text-right">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition">
                <h3 className="text-xl font-bold">Bachelor Of Technology</h3>
                <p className="text-gray-300">
                  Lovely Professional University
                </p>
                <p className="text-purple-400 text-sm mt-2">2023–2027</p>
              </div>
            </div>

            {/* CENTER DOT */}
            <div className="w-10 h-10 bg-purple-500 rounded-full border-4 border-black z-10"></div>

            {/* RIGHT IMAGE */}
            <div className="w-1/2 pl-8">
              <img
                src="/mscb.png"
                className="rounded-xl shadow-lg"
              />
            </div>
          </motion.div>

          {/* ===== ITEM 2 ===== */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            {/* LEFT IMAGE */}
            <div className="w-1/2 pr-8">
              <img
                src="/su.png"
                className="rounded-xl shadow-lg"
              />
            </div>

            {/* CENTER DOT */}
            <div className="w-10 h-10 bg-cyan-400 rounded-full border-4 border-black z-10"></div>

            {/* RIGHT CARD */}
            <div className="w-1/2 pl-8">
              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition">
                <h3 className="text-xl font-bold">Intermediate</h3>
                <p className="text-gray-300">
                  Shivalik Public School
                </p>
                <p className="text-cyan-400 text-sm mt-2">2021–2022</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}