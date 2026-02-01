
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-4 text-slate-900 dark:text-white">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-indigo-500 rounded-full"></div>
          <p className="mt-6 text-slate-500 text-center max-w-xl">
            Have a project in mind or just want to say hi? Feel free to reach out through any of these channels.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div className="lg:col-span-1 space-y-6">
            <ContactCard
              icon={<Mail />}
              title="Email Me"
              value="swedhasrinila@gmail.com"
              href="mailto:swedhasrinila@gmail.com"
              color="bg-indigo-500"
              delay={0}
            />
            <ContactCard
              icon={<Phone />}
              title="Call Me"
              value="+91 9150226330"
              href="tel:+919150226330"
              color="bg-cyan-500"
              delay={0.1}
            />
            <ContactCard
              icon={<MapPin />}
              title="Location"
              value="Cuddalore, Tamil Nadu, India"
              href="#"
              color="bg-violet-500"
              delay={0.2}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <form className="glass p-10 rounded-[2.5rem] shadow-2xl space-y-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <InputGroup label="Full Name" placeholder="John Doe" type="text" />
                <InputGroup label="Email Address" placeholder="john@example.com" type="email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold ml-1 text-slate-700 dark:text-slate-300">Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all resize-none text-slate-900 dark:text-white placeholder:text-slate-400"
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-bold rounded-2xl shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} /> Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactCard = ({ icon, title, value, href, color, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="glass p-8 rounded-3xl flex items-center space-x-6 hover:-translate-y-1 transition-all duration-300 group bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10"
  >
    <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform shadow-lg`}>
      {React.cloneElement(icon, { size: 28 })}
    </div>
    <div>
      <h4 className="text-slate-400 font-medium text-sm uppercase tracking-wider">{title}</h4>
      <a href={href} className="text-lg font-bold hover:text-indigo-500 transition-colors break-all text-slate-900 dark:text-white">{value}</a>
    </div>
  </motion.div>
);

const InputGroup = ({ label, placeholder, type }: any) => (
  <div className="space-y-2">
    <label className="text-sm font-bold ml-1 text-slate-700 dark:text-slate-300">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all text-slate-900 dark:text-white placeholder:text-slate-400"
    />
  </div>
);

export default Contact;
