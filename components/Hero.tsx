
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const roles = [
    'Student',
    'Full Stack Developer',
    'AI Enthusiast',
    'IT Support Specialist',
    'Cyber Security Learner'
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = isDeleting ? 50 : 150;

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
      } else {
        setText(currentRole.substring(0, text.length + 1));
      }

      if (!isDeleting && text === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center md:text-left"
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-sm font-semibold mb-6 tracking-wide border border-indigo-200 dark:border-indigo-800"
          >
            WELCOME TO MY UNIVERSE
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight text-slate-900 dark:text-white">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Swedha Sri S</span>
          </h1>
          
          <div className="h-12 md:h-16 text-2xl md:text-4xl font-medium text-slate-600 dark:text-slate-400 flex justify-center md:justify-start items-center">
            <span className="mr-2">I'm a</span>
            <span className="text-cyan-600 dark:text-cyan-400 font-bold border-r-4 border-cyan-500 pr-2 animate-pulse">
              {text}
            </span>
          </div>
          
          <p className="mt-8 text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mx-auto md:mx-0">
            A motivated Computer and Communication Engineering student with a passion for building AI-driven solutions, 
            securing digital spaces, and providing top-tier IT support.
          </p>
          
          <div className="mt-10 flex flex-wrap justify-center md:justify-start gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-full font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 transition-all active:scale-95 flex items-center gap-2"
            >
              <Mail size={20} />
              Contact Me
            </a>
            <a 
              href="#projects" 
              className="px-8 py-4 glass text-slate-700 dark:text-slate-200 rounded-full font-bold hover:bg-white/50 dark:hover:bg-white/10 transition-all active:scale-95 border border-slate-200 dark:border-white/10 flex items-center gap-2"
            >
              View My Work
            </a>
          </div>

          <div className="mt-8 flex justify-center md:justify-start gap-6 text-slate-400">
            <a href="#" className="hover:text-indigo-500 transition-colors transform hover:scale-110"><Github size={24} /></a>
            <a href="#" className="hover:text-indigo-500 transition-colors transform hover:scale-110"><Linkedin size={24} /></a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center items-center"
        >
          <div className="relative w-72 h-72 md:w-[450px] md:h-[450px]">
             {/* Animated rings */}
            <div className="absolute inset-0 border-2 border-indigo-500/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-4 border-2 border-cyan-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-cyan-500 rounded-full blur-[80px] opacity-20 animate-pulse"></div>
            
            {/* Main Image Container */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden glass p-3 rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl pb-12 bg-white/10 dark:bg-black/20 backdrop-blur-sm border border-white/20">
              <img 
                src="/swedhasri.png" 
                alt="Swedha Sri" 
                className="w-full h-full object-cover rounded-xl shadow-inner"
              />
              <div className="absolute bottom-4 left-0 w-full text-center">
                 <span className="font-writing text-slate-500 text-sm">Swedha Sri</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="text-slate-400 hover:text-indigo-500 transition-colors">
          <ArrowDown size={32} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
