import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaYoutube, FaTwitter, FaFacebook, FaArrowRight, FaUsers, FaCode, FaFolder } from "react-icons/fa";

const ease = [0.25, 0.46, 0.45, 0.94];
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const cardVariant = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } } };

const platforms = [
  {
    icon: FaLinkedin,
    name: "LinkedIn",
    subtitle: "Professional Network",
    href: "https://linkedin.com",
    color: "#0077b5",
  },
  {
    icon: FaInstagram,
    name: "Instagram",
    subtitle: "Visual Stories",
    href: "https://instagram.com",
    color: "#e1306c",
  },
  {
    icon: FaYoutube,
    name: "YouTube",
    subtitle: "Video Content",
    href: "https://youtube.com",
    color: "#ff0000",
  },
  {
    icon: FaTwitter,
    name: "Twitter",
    subtitle: "Quick Updates",
    href: "https://twitter.com",
    color: "#1da1f2",
  },
  {
    icon: FaFacebook,
    name: "Facebook",
    subtitle: "Social Connection",
    href: "https://facebook.com",
    color: "#4267B2",
  },
];

export default function SocialLinks() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease }}
        >
          <h2 className="section-heading flex items-center justify-center gap-3">
            <FaGithub className="text-3xl text-gray-300" />
            My{" "}
            <span className="gradient-text">GitHub</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        {/* GitHub Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease }}
          className="mb-10 rounded-2xl border border-glass-border overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
          }}
        >
          <div className="flex flex-col md:flex-row">
            {/* Left - Profile info */}
            <div className="p-8 md:w-1/3 flex flex-col items-center justify-center text-center border-r border-glass-border">
              {/* Avatar placeholder */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
                <span className="text-3xl font-bold text-white">S</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Suryansh</h3>
              <p className="text-gray-500 text-sm mb-4">Software Developer</p>

              {/* Stats */}
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                <span className="flex items-center gap-1">
                  <FaUsers className="text-primary-light" /> Followers
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <FaCode className="text-primary-light" /> Following
                </span>
              </div>
              <p className="flex items-center gap-1 text-xs text-gray-400 mb-5">
                <FaFolder className="text-yellow-400" /> Public Repos
              </p>

              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-amber-400 text-dark-900 font-semibold text-sm hover:shadow-lg hover:shadow-yellow-400/20 transition-all duration-300"
              >
                View Profile
              </motion.a>
            </div>

            {/* Right - Contribution graph area */}
            <div className="flex-1 p-8 flex items-center justify-center min-h-[200px]">
              <div className="w-full h-full rounded-xl bg-dark-900/50 border border-glass-border flex items-center justify-center">
                <p className="text-gray-600 text-sm">GitHub Contribution Graph</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {platforms.map((p) => (
            <motion.a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariant}
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glass rounded-xl p-5 card-glow project-card-glow group text-center"
            >
              <div
                className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center transition-all duration-300"
                style={{ background: `${p.color}18` }}
              >
                <p.icon
                  className="text-2xl transition-colors duration-300"
                  style={{ color: p.color }}
                />
              </div>
              <h4 className="text-sm font-bold text-white mb-0.5">{p.name}</h4>
              <p className="text-gray-500 text-xs">{p.subtitle}</p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
