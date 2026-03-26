import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Globe from "react-globe.gl";
import heroImg from "../assets/hero.png";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
} from "react-icons/fa";
import { HiGlobeAlt } from "react-icons/hi";

const socials = [
  { icon: FaGithub, href: "#" },
  { icon: FaInstagram, href: "#" },
  { icon: FaLinkedin, href: "#" },
  { icon: FaYoutube, href: "#" },
];

/* 🌍 Globe */
function InteractiveGlobe() {
  const globeRef = useRef();
  const [countries, setCountries] = useState({ features: [] });

  useEffect(() => {
    // Fetch pre-converted GeoJSON for the landmasses
    fetch('https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson')
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
      });
  }, []);

  useEffect(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.5;
      controls.enableZoom = false;
      controls.enablePan = false;

      globeRef.current.pointOfView({
        lat: 31.224,
        lng: 75.7711,
        altitude: 2,
      });
    }
  }, []);

  const ringsData = [
    {
      lat: 31.224,
      lng: 75.7711,
      maxR: 5,
      propagationSpeed: 2,
      repeatPeriod: 1200,
    },
  ];

  return (
    <Globe
      ref={globeRef}
      width={240}
      height={240}
      backgroundColor="rgba(0,0,0,0)"
      showAtmosphere={true}
      atmosphereColor="#facc15"
      atmosphereAltitude={0.15}
      // Pure black globe underneath
      globeImageUrl={null}
      globeSolidColor="#000000"

      // Landmass represented by small dots (hexagons)
      hexPolygonsData={countries.features}
      hexPolygonResolution={3} // Size/detail of the hex grid
      hexPolygonMargin={0.6}  // Spacing between dots
      hexPolygonColor={() => "#ffffff"} // Bright white dots for land

      // Keep the location ring (pulse)
      ringsData={ringsData}
      ringColor={() => "rgba(250, 204, 21, 0.8)"}
      ringMaxRadius="maxR"
      ringPropagationSpeed="propagationSpeed"
      ringRepeatPeriod="repeatPeriod"
    />
  );
}

export default function About() {
  const [time, setTime] = useState(new Date());

  // 🔥 tilt state
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const midX = rect.width / 2;
    const midY = rect.height / 2;

    setRotate({
      x: ((y - midY) / midY) * 10,
      y: ((x - midX) / midX) * 10,
    });
  };

  const handleLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  useEffect(() => {
    const i = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <section id="about" className="py-24 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto text-center">

        {/* ===== TOP PART (UNCHANGED) ===== */}
        <h2 className="text-4xl font-bold mb-6 flex justify-center items-center gap-2">
          <HiGlobeAlt /> My <span className="text-purple-400">World</span>
        </h2>

        <h1 className="text-4xl md:text-5xl font-bold mb-14">
          I'm Very Flexible With <br />
          <span className="text-cyan-400">Time Zone Communications</span>
        </h1>

        {/* ===== 3 CARDS (UNCHANGED) ===== */}
        <div className="grid md:grid-cols-3 gap-10 items-center mb-28">
          {/* LEFT */}
          <div className="relative group">
            <motion.div
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-gradient-to-b from-yellow-400 to-yellow-500 rounded-3xl h-[380px] flex items-end justify-center shadow-lg relative overflow-hidden z-10"
            >
              <img src="/photo.png" className="w-[250px] transition-transform duration-700 group-hover:scale-110" />
              
              {/* Overlay on hover for contrast */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </motion.div>

            {/* FLOATING TEXT & ARROW (Appears on Hover) */}
            <div className="absolute -right-6 md:-right-12 top-10 md:top-16 opacity-0 group-hover:opacity-100 translate-x-8 group-hover:translate-x-0 transition-all duration-500 delay-100 pointer-events-none z-20 flex flex-col items-start drop-shadow-xl">
              <span className="bg-purple-500 text-white px-4 py-2 md:px-5 md:py-2 rounded-2xl rounded-bl-sm font-bold text-sm md:text-lg rotate-12 animate-bounce shadow-xl border border-white/20 backdrop-blur-md">
                Yep, that's me! ✨
              </span>
              <svg className="w-12 h-12 md:w-16 md:h-16 text-cyan-400 mt-1 md:mt-2 ml-4 -rotate-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M80 10 Q 60 50 10 80" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-md"/>
                <path d="M30 90 L 10 80 L 25 60" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-md"/>
              </svg>
            </div>
            
            {/* Soft glow behind the arrow to make it pop */}
            <div className="absolute -right-12 top-16 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"></div>
          </div>

          {/* CENTER */}
          <motion.div className="relative rounded-3xl h-[380px] p-[2px] bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400">
            <div className="bg-black rounded-3xl h-full flex flex-col items-center justify-center px-4">
              <p className="text-sm text-gray-400 mb-3 text-center">
                🇮🇳 Phagwara, Punjab, India <br />
                UTC+05:30
              </p>
              <InteractiveGlobe />
              <p className="text-gray-400 text-sm mt-4">
                {time.toLocaleString("en-IN")}
              </p>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div 
            whileHover={{ scale: 1.05, y: -10 }}
            className="bg-gradient-to-b from-pink-400 to-pink-500 rounded-3xl h-[380px] flex flex-col items-center justify-center shadow-lg relative overflow-hidden"
          >
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
            
            <h3 className="text-2xl font-bold mb-8 text-white z-10 drop-shadow-md">Find Me Here</h3>
            
            <div className="flex gap-5 z-10">
              {[
                { icon: FaGithub, href: "https://github.com/suryansh79", label: "GitHub" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/suryansh00", label: "LinkedIn" },
                { icon: FaEnvelope, href: "mailto:sharmasuryansh790@gmail.com", label: "Email" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-14 h-14 bg-white/20 hover:bg-white/40 border border-white/30 flex items-center justify-center rounded-full text-white text-2xl transition-all duration-300 hover:scale-110 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-md"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ===== ABOUT ME ===== */}
        <div className="text-left max-w-5xl mx-auto relative">

          {/* FLOATING SHAPES */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute left-0 top-10 w-3 h-3 bg-white/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute right-10 top-0 w-6 h-6 border border-white/20"
          />

          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="text-gray-400">About</span>{" "}
            <span className="text-purple-400">Me</span>
          </h2>

          <div className="flex flex-col md:flex-row gap-12 items-center">

            {/* 🔥 IMAGE WITH TILT AND CREATIVE HOVER */}
            
            <div>
              <h3 className="text-2xl font-bold mb-5">
                I'm Suryansh
              </h3>

              <p className="text-purple-400 mb-5">Software Developer</p>

              <p className="text-gray-300 leading-relaxed mb-7">
                I am a passionate software developer with a strong focus on building scalable and impactful applications. I enjoy solving complex problems and continuously refining my coding skills. My interests lie in modern technologies such as AI, cloud computing, and system design. I strive to write clean, efficient, and maintainable code in every project I build. Collaboration and learning drive my growth as a developer. My goal is to create innovative solutions that make a meaningful real-world impact.
              </p>

              <div className="text-sm text-gray-400 mb-5">
                <p><span className="text-purple-400">Email:</span> sharmasuryansh790@gmail.com</p>
                <p><span className="text-purple-400">Place:</span> Punjab, India</p>
              </div>

              <a
                href="/Suryansh Sharma CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:scale-105 transition-transform duration-300"
              >
                Resume →
              </a>
            </div>

          </div>

          {/* QUOTE */}
          <div className="mt-16 bg-[#111] p-6 rounded-2xl border border-white/10 max-w-2xl mx-auto">
            <p className="text-cyan-300 italic">
              “The difference between theory and practice is that in theory, there is no difference between theory and practice.”
            </p>
            <p className="text-right text-pink-400 mt-2">- Richard Moore(Engineer)</p>
          </div>

        </div>

      </div>
    </section>
  );
}