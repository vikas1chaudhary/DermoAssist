import { Link } from 'react-router-dom';
import { FaLinkedin, FaInstagram, FaGithub, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">DermoAssist</h3>
            <p className="text-gray-400 text-sm">
              Personalized skincare recommendations based on your skin type and budget.
              Get expert, data-driven advice for healthy, glowing skin.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/quiz" className="hover:text-white transition-colors">
                  Skin Assessment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href="https://www.linkedin.com/in/vikas-chaudhary-/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/vis_shu_vikas/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-400 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/vikas1chaudhary"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gray-300 transition-colors"
                aria-label="GitHub"
              >
                <FaGithub className="w-6 h-6" />
              </a>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-primary-400 transition-colors"
                aria-label="Contact"
              >
                <FaEnvelope className="w-6 h-6" />
              </Link>
            </div>
            <Link
              to="/contact"
              className="inline-block text-sm text-gray-400 hover:text-white transition-colors"
            >
              Contact Us →
            </Link>
          </div>
        </div>

        {/* Developer Credit */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <span className="text-gray-400 text-sm">
                Developed with ❤️ by
              </span>
              <span className="font-semibold text-white">
                Vikas Chaudhary
              </span>
              <span className="text-2xl" role="img" aria-label="Indian Flag">
                🇮🇳
              </span>
            </div>
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} DermoAssist. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

