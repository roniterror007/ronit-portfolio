import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group bg-zinc-950 border border-zinc-900 rounded-[3rem] overflow-hidden hover:border-teal-500/20 transition-all duration-700 hover:bg-zinc-900/10"
    >
      <div className="p-8 md:p-16">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-12">
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[9px] font-mono text-teal-500 font-bold uppercase tracking-[0.4em]">
                DEPLOYMENT_{String(index + 1).padStart(2, '0')}
              </span>
              <div className="h-[1px] w-8 bg-zinc-800" />
              <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest font-bold">
                {project.role}
              </span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-zinc-100 uppercase tracking-tighter mb-8 group-hover:text-teal-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-xl text-zinc-400 font-light leading-relaxed">
              {project.description}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 lg:max-w-[300px] lg:justify-end">
            {project.techStack.map((tech) => (
              <span key={tech} className="px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 rounded-lg text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 border-t border-zinc-900 pt-12">
          <div className="space-y-6">
             <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.3em] font-bold">The Challenge</div>
             <p className="text-sm text-zinc-400 leading-relaxed font-light">{project.problem}</p>
          </div>
          <div className="space-y-6">
             <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.3em] font-bold">Core Architecture</div>
             <ul className="space-y-3">
               {project.features.map((feature, i) => (
                 <li key={i} className="flex gap-4 text-xs text-zinc-500">
                    <span className="text-teal-500/40 font-mono">0{i+1}</span>
                    <span>{feature}</span>
                 </li>
               ))}
             </ul>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="group/btn relative px-8 py-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-teal-500/40 transition-all"
          >
            <span className="relative z-10 text-[9px] font-black uppercase tracking-widest text-zinc-500 group-hover/btn:text-zinc-100 transition-colors">
              {isExpanded ? 'Collapse Schema' : 'View Engineering Analysis'}
            </span>
          </button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-12 pt-12 border-t border-zinc-900 grid lg:grid-cols-3 gap-12 pb-8">
                <div className="lg:col-span-2 space-y-10">
                  <div className="text-[9px] font-mono text-teal-500 uppercase tracking-[0.4em] font-bold">Technical Implementation Highlights</div>
                  <div className="space-y-6">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex gap-6 items-start bg-zinc-900/20 p-6 rounded-2xl border border-zinc-900">
                        <span className="text-[9px] font-mono text-zinc-700 mt-1">LOG_{i+1}</span>
                        <p className="text-sm text-zinc-300 leading-relaxed font-light">{h}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-zinc-900/40 p-10 rounded-[2.5rem] border border-zinc-800 h-fit">
                  <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.4em] font-bold mb-8">System Outcome</div>
                  <p className="text-lg text-zinc-200 font-light italic mb-10 leading-relaxed">"{project.outcome}"</p>
                  <div className="space-y-3">
                    <button className="w-full flex justify-between items-center p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-[9px] font-bold text-zinc-500 uppercase tracking-widest hover:text-teal-400 transition-colors">
                      Access Source <span className="text-zinc-800">↗</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ProjectCard;