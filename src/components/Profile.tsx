import React from 'react';
import { motion } from 'motion/react';
import { useData } from '../DataContext';
import { CheckCircle2, TrendingUp, Music, Disc } from 'lucide-react';

export const Profile: React.FC = () => {
  const { artistData } = useData();
  return (
    <section id="profile" className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/artist/800/1000"
                alt={artistData.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Stats Overlay */}
            <div className="absolute -bottom-8 -right-8 glass dark:glass-dark p-8 rounded-3xl shadow-xl hidden md:block">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <p className="text-3xl font-display font-black text-brand-blue">{artistData.stats.totalPlays}</p>
                  <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">Total Plays</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-display font-black text-brand-blue">{artistData.stats.projectsReleased}</p>
                  <p className="text-xs uppercase tracking-widest text-slate-500 mt-1">Projects</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">The Artist</h2>
            <h3 className="text-5xl font-display font-bold mb-8 leading-tight">
              Crafting the <span className="text-brand-blue">Future</span> of Sound
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
              {artistData.bio}
            </p>

            <div className="space-y-6 mb-12">
              <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500">Expertise</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {artistData.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-3 bg-white dark:bg-white/5 p-4 rounded-xl border border-slate-100 dark:border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-brand-blue" />
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-12 pt-8 border-t border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xl font-bold">{artistData.stats.totalSongs}</p>
                  <p className="text-xs uppercase text-slate-500">Tracks</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Disc className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xl font-bold">Global</p>
                  <p className="text-xs uppercase text-slate-500">Reach</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
