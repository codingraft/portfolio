import { DiMongodb } from 'react-icons/di';
import { FaReact, FaNodeJs, FaDocker, FaAws } from 'react-icons/fa';
import { FaGitAlt, FaGithub, FaHtml5, FaJs } from 'react-icons/fa6';
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri';
import { SiTypescript, SiExpress, SiRedis, SiRedux, SiSocketdotio } from 'react-icons/si';
import { GiBearFace } from 'react-icons/gi';

const skillGroups = [
  {
    title: 'FRONTEND_MODULES',
    description: 'UI/UX INTERFACE PROTOCOLS',
    color: 'text-cyan-400',
    borderColor: 'group-hover:border-cyan-500',
    skills: [
      { name: 'React', icon: <FaReact /> },
      { name: 'Next.js', icon: <RiNextjsFill /> },
      { name: 'Redux', icon: <SiRedux /> },
      { name: 'Zustand', icon: <GiBearFace /> },
      { name: 'JavaScript', icon: <FaJs /> },
      { name: 'Tailwind CSS', icon: <RiTailwindCssFill /> },
      { name: 'HTML & CSS', icon: <FaHtml5 /> },
    ],
  },
  {
    title: 'BACKEND_SYSTEMS',
    description: 'SERVER-SIDE ARCHITECTURE',
    color: 'text-fuchsia-400',
    borderColor: 'group-hover:border-fuchsia-500',
    skills: [
      { name: 'TypeScript', icon: <SiTypescript /> },
      { name: 'Node.js', icon: <FaNodeJs /> },
      { name: 'Express', icon: <SiExpress /> },
      { name: 'WebSockets', icon: <SiSocketdotio /> },
      { name: 'MongoDB', icon: <DiMongodb /> },
      { name: 'Redis', icon: <SiRedis /> },
    ],
  },
  {
    title: 'DEPLOYMENT_TOOLS',
    description: 'VERSION CONTROL & CI/CD',
    color: 'text-yellow-400',
    borderColor: 'group-hover:border-yellow-500',
    skills: [
      { name: 'Git', icon: <FaGitAlt /> },
      { name: 'GitHub', icon: <FaGithub /> },
      { name: 'Docker', icon: <FaDocker /> },
      { name: 'AWS', icon: <FaAws /> },
    ],
  },
];

const Skills = () => {
  return (
    <section id='skills' className="scroll-mt-24 border-t border-slate-800 pt-12">
      <div className="space-y-12">
        <div className="flex items-center gap-4">
          <span className="text-fuchsia-500 text-xl font-bold">{'>'} SYSTEM_CAPABILITIES</span>
          <div className="h-px flex-1 bg-slate-800"></div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <div
              key={group.title}
              className={`border border-slate-800 bg-black/50 p-6 flex flex-col gap-6 transition-colors group ${group.borderColor}`}
            >
              <div className="border-b border-slate-800 pb-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className={`text-lg font-bold ${group.color}`}>
                    {group.title}
                  </h3>
                  <span className="text-xs text-slate-600">0{idx + 1}</span>
                </div>
                <p className="text-xs text-slate-500 font-mono">
                  {group.description}
                </p>
              </div>
              
              <ul className="space-y-2">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="space-y-2">
                    <div className={`flex items-center gap-3 text-sm ${group.color}`}>
                      <span className="text-lg">
                        {skill.icon}
                      </span>
                      <span>{skill.name}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
