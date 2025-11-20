
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-green-900 bg-black/90 backdrop-blur-sm relative z-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-500 font-bold tracking-widest uppercase text-sm">
                SYSTEM_STATUS: STABLE
              </span>
            </div>
            <p className="text-green-700 text-xs font-mono">
              ID: CODINGRAFT_V2.0 // SESSION_ACTIVE
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/codingraft"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-700 hover:text-green-400 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/vaibhavg9/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-700 hover:text-green-400 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:gvaibhav864@gmail.com"
              className="text-green-700 hover:text-green-400 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="text-green-800 text-xs font-mono text-center md:text-right">
            <p>© {currentYear} CODINGRAFT_SYSTEMS_INC.</p>
            <p>ALL_RIGHTS_RESERVED // END_OF_LINE</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;