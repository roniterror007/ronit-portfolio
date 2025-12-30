import React from 'react';
import { motion } from 'framer-motion';
import { MINDSET } from '../data/content';

const EngineeringMindset: React.FC = () => {
  return (
    <section id="mindset" className="py-40 bg-zinc-950">
      <div className="max-w-6xl mx-auto px-8">
        <h2 className="text-xs font-mono text-zinc-600 text-center uppercase tracking-[0.5em] mb-24">02_ARCHITECTURAL_PRINCIPLES</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {MINDSET.map((item, idx) => (
            <motion.div 
              key={idx} 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              className="group relative p-10 bg-zinc-900/20 border border-zinc-900 rounded-[2rem] hover:border-teal-500/30 transition-all duration-500"
            >
              <div className="text-4xl font-black text-zinc-900 mb-8 group-hover:text-teal-500/10 transition-colors">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h3 className="text-xl font-black text-zinc-100 mb-6 uppercase tracking-tight group-hover:text-teal-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-zinc-500 leading-relaxed text-sm font-light">
                {item.description}
              </p>
              
              <div className="absolute top-8 right-8 w-8 h-8 opacity-5 group-hover:opacity-20 transition-opacity">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v20M2 12h20" /></svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringMindset;