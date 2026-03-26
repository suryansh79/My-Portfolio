import { FaHeart, FaGithub, FaLinkedin, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Work", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certification", href: "#certification" },
];

const socialIcons = [
  { icon: FaGithub, href: "https://github.com/suryansh79", hoverClass: "hover:text-[#6e5494] hover:border-[#6e5494]/50" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/suryansh00", hoverClass: "hover:text-[#0077b5] hover:border-[#0077b5]/50" },

];

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-glass-border bg-dark-800/50">
      <div className="max-w-6xl mx-auto">
        {/* Three column layout */}
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* About column */}
          <div>
            <h3 className="text-lg font-bold gradient-text mb-3">Suryansh's Portfolio</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Thank you for visiting my portfolio website.
              Connect with me over socials. Keep Rising 🚀.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-y-2">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-500 text-sm hover:text-primary-light transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
              Reach Me Out On
            </h3>
            <p className="text-gray-500 text-sm mb-1">sharmasuryansh790@gmail.com</p>
            <p className="text-gray-500 text-sm mb-4">India</p>
            <div className="flex gap-3">
              {socialIcons.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full border border-glass-border flex items-center justify-center text-gray-500 transition-all duration-300 text-sm ${s.hoverClass}`}
                >
                  <s.icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-glass-border pt-6 text-center">
          <p className="text-gray-600 text-sm flex items-center justify-center gap-1">
            Designed with <FaHeart className="text-primary-light text-xs" /> by{" "}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-light hover:underline"
            >
              Suryansh-Sharma
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
