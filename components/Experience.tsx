
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle, Award } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">Hackathon Experience</h2>
          <div className="w-20 h-1.5 bg-violet-500 rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-10 rounded-[2.5rem] relative overflow-hidden shadow-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full -mr-32 -mt-32 blur-[80px]"></div>

            <div className="flex flex-col md:flex-row gap-10 items-center relative z-10">
              <div className="w-24 h-24 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-violet-500/30 shrink-0 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <Trophy size={40} />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">AI Hackathon Participant</h3>
                  <span className="px-4 py-1 bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 rounded-full font-bold text-sm flex items-center gap-1">
                    <Award size={14} /> ACHIEVEMENT
                  </span>
                </div>

                <h4 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-6">AI-based Career Navigation Website</h4>

                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  Participated in an intense AI Hackathon where I designed and built a "Career Navigation" portal.
                  The platform utilizes AI to analyze user skills and preferences, offering personalized career roadmaps and educational suggestions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Real-time AI Recommendations', 'Responsive UI Architecture', 'User Data Privacy Focus', 'Interactive Roadmap Viz'].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      className="flex items-center gap-3 text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle className="text-violet-500 shrink-0" size={20} />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
