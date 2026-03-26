import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaEnvelope, FaMapMarkerAlt, FaUser, FaPhone } from "react-icons/fa";
import { HiPaperAirplane } from "react-icons/hi";

/* ================= VIDEO ROBOT ANIMATION ================= */
function AnimatedRobot() {
  return (
    <div className="relative w-full h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden rounded-2xl drop-shadow-2xl border border-glass-border">
      {/* Background glow behind video to match premium aesthetic */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-600/30 blur-2xl z-0"></div>

      {/* 
        The video file needs to be placed in the public/ folder.
        User must download the Pixabay video and name it "robot-dance.mp4".
      */}
      <video
        src="/robot-dance.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="relative z-10 w-full h-full object-cover mix-blend-screen opacity-90 transition-opacity duration-1000 hover:opacity-100"
      />

      {/* Futuristic Scanner overlay */}
      <motion.div
        className="absolute w-full h-[2px] bg-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-20 pointer-events-none"
        animate={{ y: [-175, 175, -175] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}


/* ================= MAIN COMPONENT ================= */
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* ===== HEADING ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-400 text-center text-sm italic mb-2">
            The Art Of Balance — Design, Code, and Creativity
          </p>

          <h2 className="section-heading text-center">
            Get in <span className="gradient-text">Touch</span>
          </h2>

          <div className="section-divider mx-auto" />
        </motion.div>

        {/* ===== MAIN GRID ===== */}
        <div className="grid md:grid-cols-2 gap-10 mt-12">

          {/* ===== LEFT SIDE (ROBOT CARD) ===== */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-4 md:p-6 flex items-center justify-center card-glow"
          >
            <AnimatedRobot />
          </motion.div>

          {/* ===== RIGHT SIDE (FORM) ===== */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 md:p-8 flex flex-col gap-5 card-glow"
          >
            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
              <input
                name="name"
                type="text"
                required
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-dark-700/80 border border-glass-border focus:border-primary/50 focus:outline-none text-gray-200 placeholder-gray-500 text-sm"
              />
            </div>

            <div className="relative">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
              <input
                name="email"
                type="email"
                required
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-dark-700/80 border border-glass-border focus:border-primary/50 focus:outline-none text-gray-200 placeholder-gray-500 text-sm"
              />
            </div>

            <div className="relative">
              <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
              <input
                name="phone"
                type="tel"
                placeholder="Your Phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-dark-700/80 border border-glass-border focus:border-primary/50 focus:outline-none text-gray-200 placeholder-gray-500 text-sm"
              />
            </div>

            <textarea
              name="message"
              required
              rows={4}
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-dark-700/80 border border-glass-border focus:border-primary/50 focus:outline-none text-gray-200 placeholder-gray-500 resize-none text-sm"
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
            >
              {submitted ? (
                "Message Sent! ✓"
              ) : (
                <>
                  Send Message <HiPaperAirplane className="text-lg" />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}