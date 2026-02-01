
import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Headset, Shield, Code, Sparkles, Laptop, Terminal } from 'lucide-react';
import { SKILLS } from '../constants';

const iconMap: { [key: string]: React.ElementType } = {
  'fa-robot': Bot,
  'fa-headset': Headset,
  'fa-shield-halved': Shield,
  'fa-code': Code,
  'fa-wand-magic-sparkles': Sparkles,
  'fa-laptop-code': Laptop,
};

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 text-slate-800 dark:text-slate-100">Technical Skills</h2>
          <div className="w-20 h-1.5 bg-cyan-500 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-center max-w-xl">
            Continuously evolving my toolkit to stay ahead in the rapidly changing tech landscape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skill, idx) => {
            const Icon = iconMap[skill.icon] || Code;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-3xl group hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 border border-transparent hover:border-indigo-500/20 bg-white dark:bg-slate-900"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
                    <Icon size={24} />
                  </div>
                  <span className="text-2xl font-bold text-indigo-500">{skill.percentage}%</span>
                </div>
                <h4 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100">{skill.name}</h4>
                <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                  ></motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 flex flex-wrap justify-center gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all"
        >
          {/* We can keep FontAwesome for brand icons if Lucide doesn't have them, or use simple text/others. 
              Lucide doesn't have brand icons like React/HTML usually. 
              So I'll keep the existing FontAwesome icons for brands if they are loaded via CDN, or just remove/replace them.
              The user has FontAwesome CDN in index.html, so I can keep them or use something else.
              I will keep them for the brand wall. */}
          <i className="fa-brands fa-html5 text-5xl"></i>
          <i className="fa-brands fa-css3-alt text-5xl"></i>
          <i className="fa-brands fa-js text-5xl"></i>
          <i className="fa-brands fa-react text-5xl"></i>
          <i className="fa-brands fa-node-js text-5xl"></i>
          <div className="text-5xl flex items-center"><Terminal size={48} /></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
