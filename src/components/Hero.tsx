import React from 'react';
import { motion } from 'motion/react';
import { useData } from '../DataContext';
import { Instagram, Youtube, Music2, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const { artistData } = useData();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/10 to-transparent dark:from-brand-blue/20 dark:to-slate-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/20 rounded-full blur-[120px] animate-pulse" />
        
        {/* Abstract Waveform Visual (Simplified) */}
        <div className="absolute bottom-0 left-0 w-full h-64 flex items-end justify-around px-4 opacity-20">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ height: [40, 160, 40] }}
              transition={{
                duration: 1.5 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              }}
              className="w-1 bg-brand-blue rounded-full"
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">
            Official Platform
          </h2>
          <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter mb-6">
            {artistData.name.split(' ').map((word, i) => (
              <span key={i} className={i === 0 ? 'text-slate-900 dark:text-white' : 'text-brand-blue'}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            {artistData.tagline}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <a
              href="#music"
              className="group bg-brand-blue text-white px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 hover:bg-brand-blue-dark transition-all shadow-xl shadow-brand-blue/20"
            >
              LISTEN NOW
              <Music2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </a>
            <a
              href="#videos"
              className="group border-2 border-slate-200 dark:border-white/10 px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-white/5 transition-all"
            >
              WATCH VIDEOS
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="flex items-center justify-center gap-8">
            <a href={artistData.socials.instagram} className="text-slate-400 hover:text-brand-blue transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href={artistData.socials.youtube} className="text-slate-400 hover:text-brand-blue transition-colors">
              <Youtube className="w-6 h-6" />
            </a>
            <a href={artistData.socials.tiktok} className="text-slate-400 hover:text-brand-blue transition-colors">
              <Music2 className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400"
      >
        <div className="w-6 h-10 border-2 border-slate-300 dark:border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-brand-blue rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};
