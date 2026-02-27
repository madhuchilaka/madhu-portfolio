import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-[#0a0f1c] border-t border-white/10 mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-12 text-white">

          {/* About */}
          <div>
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">
              Madhu.dev
            </h2>
            <p className="text-gray-400 leading-relaxed">
              AI/ML Enthusiast | Java Full Stack Developer | Python Developer.
              Passionate about building intelligent systems and scalable web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#about" className="hover:text-yellow-400 transition">About</a></li>
              <li><a href="#projects" className="hover:text-yellow-400 transition">Projects</a></li>
              <li><a href="#certificates" className="hover:text-yellow-400 transition">Certificates</a></li>
              <li><a href="#contact" className="hover:text-yellow-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>

            <div className="space-y-4 text-gray-400">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-yellow-400" />
                <span>chdevabixam@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhone className="text-yellow-400" />
                <span>+91 9618510663</span>
              </div>

              <div className="flex items-center gap-3">
                <FaLinkedin className="text-yellow-400" />
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-400 transition"
                >
                  LinkedIn Profile
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaGithub className="text-yellow-400" />
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-400 transition"
                >
                  GitHub Profile
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Madhu Babu Chilaka. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;