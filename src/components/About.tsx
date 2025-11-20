const highlights = [
  {
    id: '01',
    title: 'System-first thinking',
    description: 'I plan APIs, data flows, and deployment pipelines early so the product stays fast, observable, and easy to extend.',
    color: 'border-cyan-500 text-cyan-400',
  },
  {
    id: '02',
    title: 'Design-aware delivery',
    description: 'Interfaces honour typography, motion, and accessibility guidelines while staying tightly coupled with the underlying architecture.',
    color: 'border-fuchsia-500 text-fuchsia-400',
  },
  {
    id: '03',
    title: 'Quality without drama',
    description: 'Automated checks, meaningful tests, and gradual rollouts keep features shippable and stakeholders informed.',
    color: 'border-yellow-500 text-yellow-400',
  },
  {
    id: '04',
    title: 'Collaborative partner',
    description: 'Clear written updates and proactive feedback loops make async collaboration with designers and PMs straightforward.',
    color: 'border-green-500 text-green-400',
  },
];

const About = () => {
  return (
    <section id="about" className="scroll-mt-24 border-t border-slate-800 pt-12">
      <div className="space-y-12">
        <div className="flex items-center gap-4">
          <span className="text-cyan-400 text-xl font-bold">{'>'} ABOUT_ME</span>
          <div className="h-px flex-1 bg-slate-800"></div>
        </div>

        <div className="grid md:grid-cols-[1.4fr,1fr] gap-10 items-start">
          <div className="space-y-8">
            <div className="border-l-2 border-cyan-500 pl-4">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Full-stack builder with product instincts.
              </h2>
              <p className="text-slate-400 leading-relaxed">
                I architect, build, and iterate on web platforms end-to-end—balancing clean interfaces with durable backends so every release feels confident and considered.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className={`group border bg-black/50 p-4 hover:bg-slate-900/50 transition-colors relative overflow-hidden ${item.color.split(' ')[0].replace('text', 'border')}`}
                  style={{ borderColor: 'rgba(255,255,255,0.1)' }}
                >
                  <div className={`absolute top-0 right-0 p-2 text-xs font-mono opacity-50 ${item.color.split(' ')[1]}`}>{item.id}</div>
                  <h3 className={`font-bold mb-2 ${item.color.split(' ')[1]}`}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 group-hover:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                  {/* Hover border effect */}
                  <div className={`absolute inset-0 border-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${item.color.split(' ')[0]}`}></div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-fuchsia-500 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative border border-slate-800 bg-black p-1">
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay z-10 pointer-events-none"></div>
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=900&q=80" 
                  alt="Developer Workstation" 
                  className="w-full h-64 md:h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20 pointer-events-none"></div>
                
                {/* Scanline effect on image */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,243,255,0.1)_50%)] bg-[length:100%_4px] pointer-events-none z-30"></div>
                
                <div className="absolute bottom-4 left-4 z-40">
                  <p className="text-xs text-cyan-400 bg-black/80 px-2 py-1 border border-cyan-500 inline-block">
                    IMG_SRC: WORKSTATION_01
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
