
import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent mb-2">
              Swedha Sri S
            </h3>
            <p className="text-slate-500">First-year CCE Student | Full Stack Enthusiast</p>
          </div>

          <div className="flex space-x-6">
            <SocialLink href="#" icon={<Linkedin size={20} />} />
            <SocialLink href="#" icon={<Github size={20} />} />
            <SocialLink href="#" icon={<Twitter size={20} />} />
            <SocialLink href="mailto:swedhasrinila@gmail.com" icon={<Mail size={20} />} />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Swedha Sri S. Built with passion & AI.</p>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ href, icon }: any) => (
  <motion.a
    whileHover={{ y: -5 }}
    href={href}
    className="w-12 h-12 glass flex items-center justify-center rounded-full text-indigo-500 hover:bg-indigo-500 hover:text-white transition-all bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10"
  >
    {icon}
  </motion.a>
);

export default Footer;
