import { Github, ExternalLink } from 'lucide-react';
import Coderafttalk from '../assets/coderafttalk.png'
import Voiceless from '../assets/voiceless.png'
import Giphy from '../assets/giphy.png'
import Cira from '../assets/cira.png'
import Blogs from '../assets/blogs.png'

const projects = [
  {
    id: 'PRJ_01',
    title: 'CodeRaftTalk',
    description: 'Real-time chat platform with presence, secure rooms, and message history powered by React, Node.js, and MongoDB.',
    image: Coderafttalk,
    github: 'https://github.com/codingraft/CodeRaftTalk',
    live: 'https://coderafttalk.onrender.com/',
    status: 'ONLINE'
  },
  { 
    id: 'PRJ_02',
    title: 'Voiceless',
    description: 'Privacy-first feedback hub built with Next.js and MongoDB, enabling anonymous submissions and streamlined moderation.',
    image: Voiceless,
    github: 'https://github.com/codingraft/voiceless',
    live: 'https://voiceless-zeta.vercel.app/',
    status: 'ONLINE'
  },
  { 
    id: 'PRJ_03',
    title: 'Cira Store',
    description: 'Modular e-commerce experience with dynamic catalogues, checkout flow, and Firebase-backed inventory management.',
    image: Cira,
    github: 'https://github.com/codingraft/CIRA-store',
    live: 'https://cira-store-1qmot3z00-codingrafts-projects.vercel.app/',
    status: 'ONLINE'
  },
  { 
    id: 'PRJ_04',
    title: 'Codingraft Blogs',
    description: 'Content publishing platform with rich text editing, role-based access, and Appwrite-powered APIs.',
    image: Blogs,
    github: 'https://github.com/codingraft/codingraft-blogs',
    live: 'https://codingraft-blogs.vercel.app/',
    status: 'ONLINE'
  },
  {
    id: 'PRJ_05',
    title: 'Giphy Clone',
    description: 'Snappy GIF explorer that surfaces trending searches, built with React and the public Giphy API.',
    image: Giphy,
    github: 'https://github.com/codingraft/giphy-clone',
    live: 'https://giphy-clone-pi.vercel.app/',
    status: 'ONLINE'
  },
];

const Projects = () => {
  return (
    <section id='projects' className="scroll-mt-24 border-t border-slate-800 pt-12">
      <div className="space-y-12">
        <div className="flex items-center gap-4">
          <span className="text-yellow-400 text-xl font-bold">{'>'} EXECUTED_PROJECTS</span>
          <div className="h-px flex-1 bg-slate-800"></div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className={`group relative border border-slate-800 bg-black/50 transition-all duration-300 hover:border-opacity-100 ${
                index % 2 === 0 ? 'hover:border-cyan-500' : 'hover:border-fuchsia-500'
              }`}
            >
              <div className={`absolute top-0 left-0 text-black text-xs px-2 py-1 font-bold z-10 ${
                index % 2 === 0 ? 'bg-cyan-500' : 'bg-fuchsia-500'
              }`}>
                {project.id}
              </div>
              
              <div className={`relative overflow-hidden h-48 border-b border-slate-800 transition-colors ${
                index % 2 === 0 ? 'group-hover:border-cyan-500' : 'group-hover:border-fuchsia-500'
              }`}>
                <div className={`absolute inset-0 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors ${
                  index % 2 === 0 ? 'bg-cyan-500/10' : 'bg-fuchsia-500/10'
                }`}></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className={`absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ${
                  index % 2 === 0 ? 'bg-cyan-500' : 'bg-fuchsia-500'
                }`}></div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className={`text-xl font-bold transition-colors ${
                    index % 2 === 0 ? 'text-cyan-400 group-hover:text-cyan-300' : 'text-fuchsia-400 group-hover:text-fuchsia-300'
                  }`}>
                    {project.title}
                  </h3>
                  <span className="text-xs border border-slate-800 px-2 py-1 text-slate-500 rounded-full">
                    {project.status}
                  </span>
                </div>
                
                <p className="text-sm text-slate-400 leading-relaxed font-mono">
                  {project.description}
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-slate-800">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-xs uppercase tracking-wider transition-colors ${
                      index % 2 === 0 ? 'text-slate-500 hover:text-cyan-400' : 'text-slate-500 hover:text-fuchsia-400'
                    }`}
                  >
                    <Github className="w-4 h-4" />
                    [ Source_Code ]
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 text-xs uppercase tracking-wider transition-colors ${
                      index % 2 === 0 ? 'text-slate-500 hover:text-cyan-400' : 'text-slate-500 hover:text-fuchsia-400'
                    }`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    [ Live_Demo ]
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;