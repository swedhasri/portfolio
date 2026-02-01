
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">About Me</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-3xl shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 group-hover:from-indigo-500/10 group-hover:to-cyan-500/10 transition-colors duration-500"></div>
              <h3 className="text-2xl font-bold mb-4 text-indigo-500 relative z-10">Profile Summary</h3>
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300 relative z-10">
                I am a motivated first-year Computer and Communication Engineering student with a strong interest in AI,
                cybersecurity, IT support, and website development. I enjoy building real-world projects and improving my technical skills
                through continuous learning and innovation.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 relative z-10">
                <div className="flex items-center space-x-3 text-slate-500 dark:text-slate-400">
                  <MapPin className="text-indigo-500" size={20} />
                  <span>Cuddalore, TN</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-500 dark:text-slate-400">
                  <GraduationCap className="text-indigo-500" size={20} />
                  <span>CCE Student</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              {['Fast Learner', 'Tech Enthusiast', 'Problem Solver'].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                  className="px-6 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800/50 transition-colors cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-2xl font-bold text-indigo-500 ml-4"
            >
              Education Journey
            </motion.h3>
            <div className="relative border-l-2 border-indigo-500/20 ml-4 space-y-8 pb-4">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.6 }}
                  className="relative pl-8"
                >
                  <div className="absolute -left-2.5 top-0 w-5 h-5 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)] ring-4 ring-white dark:ring-slate-900"></div>
                  <div className="glass p-6 rounded-2xl shadow-lg hover:-translate-y-1 transition-transform duration-300 border border-slate-100 dark:border-white/5">
                    <span className="text-sm font-semibold text-indigo-500 bg-indigo-500/10 px-3 py-1 rounded-full mb-3 inline-block border border-indigo-500/20">
                      {edu.period}
                    </span>
                    <h4 className="text-xl font-bold mb-1 text-slate-800 dark:text-slate-100">{edu.degree}</h4>
                    <p className="text-slate-500 dark:text-slate-400 mb-2">{edu.institution}</p>
                    {edu.score && (
                      <div className="text-cyan-600 dark:text-cyan-400 font-bold bg-cyan-100 dark:bg-cyan-900/20 inline-block px-2 py-0.5 rounded text-sm">
                        Score: {edu.score}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
