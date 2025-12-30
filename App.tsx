import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { PROJECTS, SKILL_GROUPS, EDUCATION, INTERESTS, MINDSET } from './data/content';
import ProjectCard from './components/ProjectCard';
import EngineeringMindset from './components/EngineeringMindset';
import AIConsultant from './components/AIConsultant';

const TerminalIntro: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const sequence = [
    "Mounting /dev/ronit_portfolio...",
    "Decrypting system assets...",
    "Optimizing kernel parameters...",
    "Loading predictive model weights...",
    "Verifying architecture integrity...",
    "INIT COMPLETE. Access Granted."
  ];

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      if (current < sequence.length) {
        setLogs(prev => [...prev, sequence[current]]);
        current++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 800);
      }
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed inset-0 z-[200] bg-zinc-950 flex flex-col items-center justify-center font-mono p-6"
    >
      <div className="max-w-md w-full border border-zinc-900 bg-zinc-900/20 p-8 rounded-2xl">
        <div className="flex gap-2 mb-6">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/40"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-teal-500/40"></div>
        </div>
        <div className="space-y-1.5">
          {logs.map((log, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -5 }} 
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] md:text-xs flex gap-3"
            >
              <span className="text-zinc-700 tracking-tighter">[{new Date().toLocaleTimeString([], {hour12: false})}]</span>
              <span className={i === sequence.length - 1 ? "text-teal-400 font-bold" : "text-zinc-500"}>{log}</span>
            </motion.div>
          ))}
          <motion.div 
            animate={{ opacity: [0, 1] }} 
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="w-1.5 h-3 bg-teal-500 inline-block align-middle"
          />
        </div>
      </div>
      <div className="absolute bottom-12 text-[10px] text-zinc-800 tracking-[0.4em] uppercase font-bold">
        Secure Boot // Ronit_Das_v2.4
      </div>
    </motion.div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) return <AnimatePresence mode="wait"><TerminalIntro key="intro" onComplete={() => setLoading(false)} /></AnimatePresence>;

  return (
    <div className="relative bg-zinc-950 text-zinc-200 selection:bg-teal-500/20">
      {/* Dynamic Progress Indicator */}
      <motion.div className="fixed top-0 left-0 right-0 h-[1px] bg-teal-500/50 z-[110] origin-left" style={{ scaleX }} />
      
      {/* Global Status Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-10 bg-zinc-950/80 backdrop-blur-xl border-t border-zinc-900 z-[100] px-8 flex items-center justify-between text-[9px] font-mono text-zinc-600 uppercase tracking-widest hidden md:flex">
        <div className="flex gap-8">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
            SYSTEM_ONLINE
          </span>
          <span>BENGALURU_IND // GMT+5:30</span>
        </div>
        <div className="flex gap-8">
          <span>PORTFOLIO_V2.4</span>
          <span>© 2025 RONIT DAS</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] px-8 py-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pointer-events-auto">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex flex-col group text-left">
              <span className="text-xl font-black tracking-tighter leading-none group-hover:text-teal-400 transition-colors">RONIT DAS</span>
              <span className="text-[8px] font-mono text-zinc-600 tracking-[0.4em] uppercase transition-all group-hover:text-zinc-400">AI/ML Engineering student</span>
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="hidden lg:flex gap-12 bg-zinc-900/30 backdrop-blur-2xl border border-white/5 px-10 py-4 rounded-full pointer-events-auto shadow-2xl shadow-black/50"
          >
            {['About', 'Work', 'Stack', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-500 hover:text-teal-400 transition-colors"
              >
                {item}
              </button>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pointer-events-auto">
            <button 
              onClick={() => scrollTo('contact')}
              className="px-6 py-2.5 bg-zinc-100 text-zinc-950 text-[9px] font-black uppercase tracking-widest rounded-full hover:bg-teal-500 hover:text-white transition-all shadow-xl shadow-white/5"
            >
              Establish Link
            </button>
          </motion.div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center relative px-8 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <svg width="100%" height="100%"><defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)" /></svg>
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block px-4 py-1 border border-teal-500/20 bg-teal-500/5 rounded-full text-[9px] font-mono text-teal-500 uppercase tracking-[0.4em] mb-12 animate-pulse">
                Seeking Summer 2026 Engineering Internships
              </span>
              <h1 className="text-7xl md:text-[10vw] font-black tracking-tighter uppercase leading-[0.85] mask-text mb-12">
                Ronit Das
              </h1>
              <p className="text-xl md:text-3xl font-light text-zinc-400 leading-relaxed mb-16 max-w-3xl mx-auto">
                <span className="text-zinc-100 font-medium italic underline decoration-teal-500/30 underline-offset-8 decoration-2">AI/ML Engineering Student</span> at PES University, architecting scalable systems at the intersection of intelligence and production.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6">
                <button 
                  onClick={() => scrollTo('work')}
                  className="group relative px-10 py-5 bg-teal-600 rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95"
                >
                  <span className="relative z-10 text-white font-black uppercase tracking-[0.2em] text-[10px]">Execute Work Analysis</span>
                  <div className="absolute inset-0 bg-teal-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </button>
                <button 
                  onClick={() => window.open('https://github.com/roniterror007', '_blank')}
                  className="px-10 py-5 border border-zinc-800 rounded-2xl hover:bg-zinc-900 transition-all font-black uppercase tracking-[0.2em] text-[10px] text-zinc-500 hover:text-zinc-100"
                >
                  Fetch Repositories
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Narrative Section */}
        <section id="about" className="py-40 border-y border-zinc-900 bg-zinc-900/10">
          <div className="max-w-6xl mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-32 items-center">
              <motion.div whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: -30 }} transition={{ duration: 0.8 }}>
                <h2 className="text-xs font-mono text-teal-500 font-bold uppercase tracking-[0.5em] mb-10">01_CORE_NARRATIVE</h2>
                <div className="space-y-8 text-2xl text-zinc-400 font-light leading-relaxed">
                  <p>
                    I am an <strong className="text-zinc-100">AI/ML Engineering Student</strong> focused on the transition from experimental models to production-grade software. 
                  </p>
                  <p>
                    Currently targeting <strong className="text-zinc-100">Summer 2026 internships</strong>, I specialize in full-stack engineering with a heavy emphasis on real-time data pipelines and predictive architectures.
                  </p>
                </div>
              </motion.div>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Predictive Precision", value: "97.2%" },
                  { label: "Internship Window", value: "2026" },
                  { label: "Systems Target", value: "AIML" },
                  { label: "Architecture", value: "MERN+" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileInView={{ opacity: 1, scale: 1 }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-3xl"
                  >
                    <span className="block text-3xl font-black text-zinc-100 mb-2">{item.value}</span>
                    <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mindset Section */}
        <EngineeringMindset />

        {/* Work Section */}
        <section id="work" className="py-40 bg-zinc-900/5">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
              <div>
                <span className="text-[9px] font-mono text-teal-500 font-bold uppercase tracking-[0.5em] block mb-6">03_DEPLOYED_SYSTEMS</span>
                <h2 className="text-6xl font-black uppercase tracking-tighter leading-none text-zinc-100">Featured <br/>Architecture.</h2>
              </div>
              <p className="max-w-sm text-zinc-500 font-light text-lg">In-depth case studies of high-signal projects spanning predictive modeling and full-stack development.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-12">
              {PROJECTS.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="stack" className="py-40 border-t border-zinc-900">
          <div className="max-w-7xl mx-auto px-8">
            <h2 className="text-xs font-mono text-zinc-600 text-center uppercase tracking-[0.5em] mb-24">Technical Arsenal Matrix</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SKILL_GROUPS.map((group, idx) => (
                <motion.div 
                  key={group.category}
                  whileInView={{ opacity: 1, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-10 bg-zinc-900/20 border border-zinc-900 rounded-[2.5rem] hover:border-teal-500/20 transition-all"
                >
                  <span className="text-[10px] font-mono text-teal-500 mb-10 uppercase tracking-[0.3em] font-bold block">{group.category}</span>
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map(skill => (
                      <span key={skill} className="px-4 py-2 bg-zinc-900/50 border border-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-widest rounded-xl">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-60 relative overflow-hidden bg-zinc-900/20">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <motion.h2 
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              className="text-7xl md:text-[8vw] font-black uppercase tracking-tighter leading-none text-zinc-100 mb-12"
            >
              Initialize <br/>
              <span className="text-teal-500">Dialogue.</span>
            </motion.h2>
            <p className="text-2xl text-zinc-500 font-light mb-16 max-w-2xl mx-auto leading-relaxed">
              Seeking collaborative Summer 2026 internship opportunities in Software Engineering and AIML roles. Let's discuss systemic challenges and innovative solutions.
            </p>
            
            <div className="flex flex-col items-center gap-12">
              <button 
                onClick={() => window.location.href = 'mailto:ronittd2005@gmail.com'}
                className="group relative px-16 py-8 bg-zinc-100 rounded-3xl overflow-hidden transition-transform active:scale-95 shadow-2xl"
              >
                <span className="relative z-10 text-zinc-950 text-xl font-black uppercase tracking-widest">Send Transmission</span>
                <div className="absolute inset-0 bg-teal-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </button>
              
              <div className="flex gap-16 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
                <a href="https://linkedin.com/in/ronit-das-3b57b6290/" target="_blank" className="text-xs font-mono uppercase tracking-[0.3em] hover:text-teal-400">LinkedIn</a>
                <a href="https://github.com/roniterror007" target="_blank" className="text-xs font-mono uppercase tracking-[0.3em] hover:text-teal-400">GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-24 px-8 border-t border-zinc-900 text-center">
         <p className="text-[9px] font-mono text-zinc-800 uppercase tracking-[0.8em]">Designed and Engineered by Ronit Das // AI/ML Student // 2025</p>
      </footer>
      
      {/* AI Consultant */}
      <AIConsultant />
    </div>
  );
};

export default App;