import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaTwitter, FaYoutube, FaInstagram, FaEnvelope } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";
import { Typewriter } from "react-simple-typewriter";

/* ─── Shared easeOut transition preset ─── */
const ease = [0.25, 0.46, 0.45, 0.94];

/* ─── Particle Network Background ─── */
function ParticleNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2.5 + 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,255,255,${0.1 * (1 - dist / 160)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.3 + p.r * 0.1})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });
      animationId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}

/* ─── Enhanced 3D Robot Illustration ─── */
function RobotIllustration() {
  return (
    <div className="relative">
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        {/* AI text behind */}
        <div className="absolute -top-8 -right-4 text-8xl md:text-[10rem] font-black text-white/[0.03] select-none tracking-tight">
          AI
        </div>

        <div className="relative z-10 flex flex-col items-center">
          {/* Antenna */}
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2.5 h-2.5 rounded-full bg-cyan shadow-[0_0_12px_rgba(1,176,248,0.8)] mb-0.5"
          />
          <div className="w-0.5 h-5 bg-gradient-to-b from-cyan/60 to-transparent" />

          {/* Head */}
          <div className="w-36 h-26 md:w-44 md:h-32 rounded-2xl bg-gradient-to-b from-[#1a1a3e] to-[#0d0d2b] border border-purple-500/30 flex items-center justify-center gap-5 shadow-[0_0_30px_rgba(124,58,237,0.15)] relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
            <div className="absolute top-1 right-2 w-8 h-1 rounded-full bg-white/[0.06] rotate-12" />

            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-6 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)]"
              />
              <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white/80" />
            </div>
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                className="w-6 h-6 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)]"
              />
              <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white/80" />
            </div>
          </div>

          <div className="w-5 h-3 bg-gradient-to-b from-[#1a1a3e] to-[#15152e] rounded-b" />

          <div className="flex items-start gap-0">
            <motion.div
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center mt-4 -mr-1.5"
            >
              <div className="w-3 h-16 md:h-20 rounded-full bg-gradient-to-b from-[#1a1a3e] to-[#15152e] border border-purple-500/20" />
              <div className="w-4 h-4 rounded-full bg-[#1a1a3e] border border-purple-500/20 -mt-1" />
            </motion.div>

            <div className="w-32 h-36 md:w-40 md:h-44 rounded-xl bg-gradient-to-b from-[#1a1a3e] via-[#15152e] to-[#0d0d2b] border border-purple-500/25 flex items-center justify-center shadow-[0_0_25px_rgba(124,58,237,0.1)] relative overflow-hidden">
              <div className="absolute top-3 left-3 right-3 h-0.5 bg-purple-500/10 rounded" />
              <div className="absolute top-5 left-3 right-3 h-0.5 bg-purple-500/5 rounded" />
              <div className="w-18 h-18 md:w-22 md:h-22 rounded-xl bg-gradient-to-br from-pink-500 via-rose-500 to-red-500 flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.3)] relative">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent to-white/10" />
                <span className="text-white font-bold text-xl md:text-2xl relative z-10 drop-shadow-lg">S&S</span>
              </div>
            </div>

            <motion.div
              animate={{ rotate: [3, -3, 3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center mt-4 -ml-1.5"
            >
              <div className="w-3 h-16 md:h-20 rounded-full bg-gradient-to-b from-[#1a1a3e] to-[#15152e] border border-purple-500/20" />
              <div className="w-4 h-4 rounded-full bg-[#1a1a3e] border border-purple-500/20 -mt-1" />
            </motion.div>
          </div>

          <div className="relative mt-1">
            <div className="w-40 h-7 md:w-48 md:h-9 rounded-lg bg-gradient-to-r from-purple-900 via-pink-800 to-purple-900 shadow-[0_0_30px_rgba(168,85,247,0.2)]" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-4 rounded-full bg-purple-500/10 blur-md" />
          </div>
        </div>
      </motion.div>
      <div className="absolute -inset-16 bg-gradient-to-t from-purple-600/8 via-transparent to-transparent rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl" />
    </div>
  );
}

/* ─── Hero Section ─── */
export default function Hero() {
  /* Stagger container variant */
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.18 } },
  };

  /* Child variant: fade-in from bottom */
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden animated-gradient-bg"
    >
      {/* Particle network */}
      <ParticleNetwork />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-[1]" />

      {/* Content with stagger */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10"
      >
        {/* Left – Text */}
        <div className="flex-1 text-left">
          <motion.p variants={fadeUp} className="text-white text-3xl md:text-5xl font-bold mb-2">
            Hi There,
          </motion.p>

          <motion.h1 variants={fadeUp} className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            I'm{" "}
            <span className="gradient-text-cyan">Suryansh Sharma</span>
          </motion.h1>

          <motion.div variants={fadeUp} className="text-xl md:text-2xl text-gray-300 mb-8 font-medium">
            <span className="text-white">I Am Into </span>
            <span className="text-primary-light">
              <Typewriter
                words={[
                  "Software Development",
                  "Artificial Intelligence",
                  "Cloud Computing",
                  "Full Stack Development",
                ]}
                loop
                cursor
                cursorStyle="|"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </motion.div>

          {/* CTA Button with tap / hover */}
          <motion.div variants={fadeUp} className="mb-8">
            <motion.a
              href="#about"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/20 transition-shadow duration-300 hover:shadow-primary/40"
            >
              About <HiArrowDown className="text-lg" />
            </motion.a>
          </motion.div>

          {/* Social icons row */}
          <motion.div variants={fadeUp} className="flex items-center gap-5">
            {[
              { icon: FaGithub, href: "https://github.com/suryansh79" },
              { icon: FaEnvelope, href: "mailto:sharmasuryansh790@gmail.com" },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.25, y: -3 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="text-gray-400 hover:text-cyan text-2xl transition-colors duration-200 hover:drop-shadow-[0_0_8px_rgba(1,176,248,0.5)]"
              >
                <s.icon />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Right – Robot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease }}
          className="flex-1 flex justify-center items-center"
        >
          <RobotIllustration />
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-cyan"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
