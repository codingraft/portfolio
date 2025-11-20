import { Toaster } from "react-hot-toast";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-black text-slate-300 font-mono relative overflow-hidden crt selection:bg-cyan-500 selection:text-black">
      <div className="scanline"></div>
      
      {/* System Status Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-black/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between text-xs md:text-sm">
          <div className="flex items-center gap-4">
            <span className="animate-pulse text-green-500">● SYSTEM ONLINE</span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="hidden sm:inline text-slate-500">MEM: 64TB OK</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-cyan-400 hover:bg-cyan-950/30 px-2 py-1 transition-colors uppercase tracking-widest text-slate-400"
              >
                [{item}]
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <span className="text-fuchsia-500">v2.0.4</span>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-10 px-4 max-w-6xl mx-auto space-y-32 relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#000',
            border: '1px solid #00f3ff',
            color: '#00f3ff',
            fontFamily: 'Share Tech Mono, monospace',
          },
        }}
      />
    </div>
  );
}

export default App;
