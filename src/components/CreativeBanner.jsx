import { motion } from "framer-motion";

export default function CreativeBanner() {
  return (
    <section className="py-32 px-6 bg-black text-center relative overflow-hidden">

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight 
                   bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 
                   bg-clip-text text-transparent mb-20"
      >
        The Art Of Balance — Design, Code, And Creativity
      </motion.h2>

      {/* Image */}
      <motion.img
        src="/hero.png"  // 👈 replace with your image
        alt="creative"
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto w-[220px] md:w-[280px] drop-shadow-[0_0_40px_rgba(236,72,153,0.5)]"
      />

      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 via-transparent to-pink-900/10 pointer-events-none" />

    </section>
  );
}