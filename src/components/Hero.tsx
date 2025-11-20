
import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Full Stack Engineer";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="min-h-[60vh] flex flex-col justify-center relative border-l-2 border-slate-800 pl-6 md:pl-12">
      <div className="absolute top-0 left-0 w-2 h-2 bg-cyan-500 -translate-x-[5px]"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 bg-fuchsia-500 -translate-x-[5px]"></div>

      <div className="space-y-8">
        <div className="space-y-2">
          <p className="text-cyan-400 text-sm md:text-base tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-500 animate-pulse"></span>
            IDENTITY_VERIFIED: Vaibhav aka Codingraft
          </p>
          <h1 className="text-4xl md:text-7xl font-bold text-white glow-text uppercase">
            {text}<span className="animate-pulse text-fuchsia-500">_</span>
          </h1>
        </div>

        <div className="p-4 border border-slate-800 bg-slate-900/30 max-w-xl backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
          </div>
          <p className="text-slate-300 font-mono text-sm md:text-base leading-relaxed">
            <span className="text-fuchsia-500">{'>'}</span> INITIALIZING NEURAL LINK...<br/>
            <span className="text-fuchsia-500">{'>'}</span> SUBJECT: <span className="text-cyan-400">FULL STACK DEVELOPER</span><br/>
            <span className="text-fuchsia-500">{'>'}</span> LOCATION: <span className="text-yellow-400">DELHI, INDIA</span><br/>
            <span className="text-fuchsia-500">{'>'}</span> STATUS: <span className="text-green-500">AVAILABLE FOR ASSIGNMENT</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <a
            href="#projects"
            className="group relative px-6 py-3 bg-cyan-950/30 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all duration-300 uppercase tracking-wider text-sm font-bold"
          >
            <span className="absolute top-0 left-0 w-1 h-1 bg-cyan-500 transition-all group-hover:w-full group-hover:h-full opacity-20"></span>
            [ Execute: View_Work ]
          </a>
          <a
            href="#contact"
            className="group relative px-6 py-3 border border-fuchsia-500 text-fuchsia-500 hover:bg-fuchsia-500 hover:text-black transition-all duration-300 uppercase tracking-wider text-sm font-bold"
          >
            [ Init: Contact_Protocol ]
          </a>
        </div>

        <div className="flex items-center gap-6 pt-8 border-t border-slate-800">
          <div className="flex items-center gap-4">
            <a href="https://github.com/codingraft" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com/in/vaibhavg9/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:gvaibhav864@gmail.com" className="text-slate-500 hover:text-fuchsia-400 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
          <div className="h-px flex-1 bg-slate-800"></div>
          <div className="text-xs text-slate-600 uppercase tracking-widest">
            System_Ready
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;