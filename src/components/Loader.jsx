import { motion } from "framer-motion";
import { useEffect, useMemo } from "react";

// The brand new SVG Animated Rocket!
const AnimatedRocket = () => {
  return (
    <div className="relative flex flex-col items-center justify-center translate-y-[-10px]">
      {/* ROCKET BODY */}
      <svg
        width="100"
        height="150"
        viewBox="0 0 100 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="z-20 relative drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]"
      >
        {/* Left Fin */}
        <motion.path
          d="M30 90 L10 115 L10 130 L32 108Z"
          fill="#ef4444"
          animate={{ x: [-1, 1, -1] }}
          transition={{ duration: 0.1, repeat: Infinity }}
        />
        {/* Right Fin */}
        <motion.path
          d="M70 90 L90 115 L90 130 L68 108Z"
          fill="#dc2626"
          animate={{ x: [1, -1, 1] }}
          transition={{ duration: 0.1, repeat: Infinity }}
        />

        {/* Central Body (Shaking slightly differently) */}
        <motion.g
          animate={{ y: [-1, 1, -1] }}
          transition={{ duration: 0.15, repeat: Infinity }}
        >
          {/* Main Hull */}
          <path
            d="M50 10 C25 40 25 90 28 110 C40 115 60 115 72 110 C75 90 75 40 50 10 Z"
            fill="#f8fafc"
          />
          {/* Shading/Highlight */}
          <path
            d="M50 10 C60 40 60 90 62 108 L50 112 C38 108 40 40 50 10 Z"
            fill="#e2e8f0"
            opacity="0.6"
          />

          {/* Nose Cone */}
          <path
            d="M50 10 C40 25 33 40 31 52 L69 52 C67 40 60 25 50 10 Z"
            fill="#ef4444"
          />

          {/* Window Frame & Glass */}
          <circle cx="50" cy="72" r="14" fill="#cbd5e1" />
          <circle cx="50" cy="72" r="10" fill="#0ea5e9" />
          <circle cx="47" cy="69" r="4" fill="#ffffff" opacity="0.9" />

          {/* Engine Base / Thruster */}
          <path d="M35 110 L65 110 L70 120 L30 120 Z" fill="#475569" />
          <path d="M38 120 L62 120 L65 125 L35 125 Z" fill="#334155" />
        </motion.g>
      </svg>

      {/* ROCKET EXHAUST FLAMES (Inner SVG) */}
      <motion.div className="absolute top-[115px] left-1/2 -translate-x-1/2 flex justify-center z-10 w-[60px] h-[120px]">
        <motion.svg
          width="60"
          height="120"
          viewBox="0 0 60 120"
          fill="none"
          animate={{ scaleY: [1, 1.2, 0.9, 1.3, 1] }}
          transition={{ duration: 0.3, repeat: Infinity, ease: "easeInOut" }}
          className="origin-top"
        >
          <defs>
            <linearGradient
              id="coreFlame"
              x1="30"
              y1="0"
              x2="30"
              y2="120"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#f97316" />
              <stop offset="0.5" stopColor="#ef4444" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="innerFlame"
              x1="30"
              y1="0"
              x2="30"
              y2="80"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#fef08a" />
              <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer Orange/Red Flame */}
          <motion.path
            d="M15 0 L45 0 C45 0 55 50 30 120 C5 50 15 0 15 0 Z"
            fill="url(#coreFlame)"
            animate={{
              d: [
                "M15 0 L45 0 C45 0 55 50 30 120 C5 50 15 0 15 0 Z",
                "M15 0 L45 0 C45 0 45 40 30 90 C15 40 15 0 15 0 Z",
                "M15 0 L45 0 C45 0 60 45 30 110 C0 45 15 0 15 0 Z",
                "M15 0 L45 0 C45 0 55 50 30 120 C5 50 15 0 15 0 Z",
              ],
            }}
            transition={{ duration: 0.2, repeat: Infinity, ease: "easeInOut" }}
            className="drop-shadow-[0_0_20px_rgba(249,115,22,0.8)]"
          />

          {/* Inner Yellow/White Flame */}
          <motion.path
            d="M22 0 L38 0 C38 0 45 35 30 80 C15 35 22 0 22 0 Z"
            fill="url(#innerFlame)"
            animate={{
              d: [
                "M22 0 L38 0 C38 0 45 35 30 80 C15 35 22 0 22 0 Z",
                "M22 0 L38 0 C38 0 40 25 30 60 C20 25 22 0 22 0 Z",
                "M22 0 L38 0 C38 0 48 30 30 75 C12 30 22 0 22 0 Z",
                "M22 0 L38 0 C38 0 45 35 30 80 C15 35 22 0 22 0 Z",
              ],
            }}
            transition={{ duration: 0.15, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.svg>
      </motion.div>

      {/* SMOKE PARTICLES CLOUDS */}
      <div className="absolute top-[130px] z-0 flex items-center justify-center">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-slate-700/60 blur-[6px]"
            initial={{ scale: 0, opacity: 0.8, x: 0, y: 0 }}
            animate={{
              scale: [0, 2 + Math.random() * 2, 4],
              opacity: [0.8, 0.4, 0],
              x: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 100],
              y: [0, 20 + Math.random() * 40],
            }}
            transition={{
              duration: 0.6 + Math.random() * 0.4,
              repeat: Infinity,
              delay: Math.random() * 0.4,
              ease: "easeOut",
            }}
            style={{
              width: `${20 + Math.random() * 20}px`,
              height: `${20 + Math.random() * 20}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default function Loader({ onFinish }) {
  useEffect(() => {
    // Wait for the full 2.8s sequence + a 0.4s fade out
    const timer = setTimeout(() => {
      onFinish();
    }, 3200);
    return () => clearTimeout(timer);
  }, [onFinish]);

  // Array to hold fixed random values for speed lines (avoids re-rendering jitter)
  const speedLines = useMemo(
    () =>
      Array.from({ length: 30 }).map(() => ({
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 0.4,
        duration: 0.2 + Math.random() * 0.2, // Between 0.2s and 0.4s
      })),
    []
  );

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.8, duration: 0.4, ease: "easeInOut" }}
      className="fixed inset-0 bg-[#020617] flex items-center justify-center z-[100] overflow-hidden"
    >
      <div className="relative flex items-center justify-center w-full h-full">
        {/* SPEED LINES (Warp speed effect) */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 0, 0, 0, 0, 1, 0] }}
          transition={{
            duration: 2.8,
            times: [0, 0.2, 0.4, 0.5, 0.6, 0.75, 0.85, 1],
          }}
        >
          {speedLines.map((line, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] bg-cyan-300/40 rounded-full"
              style={{
                left: line.left,
                top: "-100px", // start above view
                height: "150px",
              }}
              animate={{
                y: [0, typeof window !== "undefined" ? window.innerHeight + 200 : 1200],
              }}
              transition={{
                duration: line.duration,
                repeat: Infinity,
                ease: "linear",
                delay: line.delay,
              }}
            />
          ))}
        </motion.div>

        {/* ASSEMBLY CONTAINER (Rocket + Fire) */}
        <motion.div
          className="relative z-20 flex flex-col items-center justify-center"
          initial={{ rotate: 25, y: 0 }}
          animate={{
            rotate: [25, 27, 23, 25, 25, 0, 0, 0, 0],
            y: [0, -2, 2, -2, 0, 0, 2, -5, -1500],
            x: [0, 2, -2, 2, 0, 0, -2, 2, 0],
          }}
          transition={{
            duration: 2.8,
            times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 1],
            ease: "easeInOut",
          }}
        >
          {/* INJECT ANIMATED ROCKET INSTEAD OF STATIC IMAGE */}
          <AnimatedRocket />

          {/* MAIN LAUNCH FIRE EXHAUST FLAME */}
          {/* Kept here specifically for the blast-off phase where it extends massively! */}
          <motion.div
            className="origin-top mt-[-30px] w-10 rounded-full blur-[4px] absolute top-[140px]"
            animate={{
              height: [20, 30, 20, 40, 30, 100, 200, 500, 800],
              opacity: [0, 0, 0, 0, 0, 0.8, 1, 1, 0],
              background: [
                "linear-gradient(to bottom, #fb923c, transparent)",
                "linear-gradient(to bottom, #ef4444, #f59e0b, transparent)",
                "linear-gradient(to bottom, #fb923c, transparent)",
                "linear-gradient(to bottom, #ef4444, #f59e0b, transparent)",
                "linear-gradient(to bottom, #fb923c, transparent)",
                "linear-gradient(to bottom, #3b82f6, #ef4444, transparent)",
                "linear-gradient(to bottom, #60a5fa, #3b82f6, #ef4444, transparent)",
                "linear-gradient(to bottom, #e0f2fe, #60a5fa, #3b82f6, transparent)",
                "linear-gradient(to bottom, #e0f2fe, transparent)",
              ],
            }}
            transition={{
              duration: 2.8,
              times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 1],
              ease: "easeOut",
            }}
          />
        </motion.div>

        {/* GLOWING RINGS / SHOCKWAVES */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1, 1.2, 1, 1.5, 2, 3, 40],
            opacity: [0.3, 0.5, 0.3, 0.6, 0.4, 0.8, 0.9, 1, 0],
          }}
          transition={{
            duration: 2.8,
            times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 1],
            ease: "easeIn",
          }}
          className="absolute w-40 h-40 rounded-full bg-cyan-500/10 border border-cyan-400/30 shadow-[0_0_50px_rgba(34,211,238,0.5)] mix-blend-screen"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1, 1.4, 1.2, 2, 2.5, 4, 45],
            opacity: [0.2, 0.4, 0.2, 0.5, 0.3, 0.7, 0.8, 1, 0],
          }}
          transition={{
            duration: 2.8,
            times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.75, 1],
            ease: "easeIn",
          }}
          className="absolute w-28 h-28 rounded-full bg-purple-500/10 border border-purple-400/30 shadow-[0_0_40px_rgba(168,85,247,0.5)] mix-blend-screen"
        />

        {/* LOADING TEXT SEQUENCE */}
        <motion.div
          animate={{ opacity: [1, 1, 0, 0, 0], scale: [1, 1, 1.1, 1, 1] }}
          transition={{ duration: 2.8, times: [0, 0.4, 0.5, 0.7, 1] }}
          className="absolute bottom-[20%] text-cyan-400 font-mono text-sm md:text-lg tracking-[0.4em] uppercase font-bold text-center z-30"
        >
          Preparing...
        </motion.div>

        <motion.div
          animate={{ opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1, 1.1, 1.2] }}
          transition={{ duration: 2.8, times: [0, 0.4, 0.5, 0.7, 1] }}
          className="absolute bottom-[20%] text-orange-400 font-mono text-sm md:text-lg tracking-[0.4em] uppercase font-bold text-center z-30"
        >
          Ignition!
        </motion.div>

        <motion.div
          animate={{ opacity: [0, 0, 0, 0, 1, 0], scale: [0.9, 0.9, 0.9, 0.9, 1, 1.5] }}
          transition={{ duration: 2.8, times: [0, 0.4, 0.5, 0.7, 0.8, 1] }}
          className="absolute bottom-[20%] text-blue-400 font-mono text-sm md:text-lg tracking-[0.4em] uppercase font-bold text-center z-30 drop-shadow-[0_0_10px_rgba(96,165,250,0.8)]"
        >
          Warp Speed
        </motion.div>
      </div>
    </motion.div>
  );
}