import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useData } from '../DataContext';
import { Song } from '../data';
import { Play, Pause, Search, Filter, Music, Heart, Share2, Volume2, X } from 'lucide-react';
import { useAudioContext } from '../AudioContext';

export const MusicSection: React.FC = () => {
  const { songs } = useData();
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const { currentSong, isPlaying, playSong, progress, seek, togglePlay } = useAudioContext();

  const genres = useMemo(() => ['All', ...new Set(songs.map(s => s.genre))], []);

  const filteredSongs = songs.filter(song => {
    const matchesSearch = song.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = selectedGenre === 'All' || song.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const featuredTrack = songs.find(s => s.featured) || songs[0];

  const handleShare = (song: Song) => {
    if (navigator.share) {
      navigator.share({
        title: song.title,
        text: `Check out ${song.title} by Blue Kiyz`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert(`Link to ${song.title} copied to clipboard!`);
    }
  };

  return (
    <section id="music" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">Discography</h2>
            <h3 className="text-5xl font-display font-bold">Latest Releases</h3>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search tracks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full py-3 pl-12 pr-6 focus:outline-none focus:border-brand-blue transition-colors"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="appearance-none w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full py-3 pl-12 pr-10 focus:outline-none focus:border-brand-blue transition-colors"
              >
                {genres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Featured Track */}
        {!search && selectedGenre === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 relative group cursor-pointer overflow-hidden rounded-3xl"
            onClick={() => playSong(featuredTrack)}
          >
            <div className="aspect-[21/9] relative">
              <img
                src={featuredTrack.coverUrl}
                alt={featuredTrack.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                  <span className="bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 inline-block">
                    Featured Track
                  </span>
                  <h4 className="text-4xl md:text-6xl font-display font-black text-white mb-2">{featuredTrack.title}</h4>
                  <p className="text-slate-300 font-medium">{featuredTrack.genre}</p>
                </div>
                <button className="w-20 h-20 rounded-full bg-brand-blue text-white flex items-center justify-center shadow-2xl shadow-brand-blue/40 transform transition-transform group-hover:scale-110">
                  {currentSong?.id === featuredTrack.id && isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredSongs.map((song) => (
              <motion.div
                key={song.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => playSong(song)}
                      className="w-16 h-16 rounded-full bg-white text-brand-blue flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform"
                    >
                      {currentSong?.id === song.id && isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                    </button>
                  </div>
                </div>
                <h4 className="font-bold text-lg truncate">{song.title}</h4>
                <p className="text-sm text-slate-500">{song.genre}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Global Audio Player */}
      <AnimatePresence>
        {currentSong && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 w-full z-[60] px-4 pb-4"
          >
            <div className="max-w-5xl mx-auto glass-dark rounded-2xl p-4 shadow-2xl border border-white/10 flex items-center gap-6">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <img
                  src={currentSong.coverUrl}
                  alt={currentSong.title}
                  className="w-12 h-12 rounded-lg object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h5 className="text-white font-bold text-sm truncate">{currentSong.title}</h5>
                  <p className="text-slate-400 text-xs truncate">{currentSong.genre}</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 flex-[2]">
                <div className="flex items-center gap-6">
                  <button className="text-slate-400 hover:text-white transition-colors"><Music className="w-4 h-4" /></button>
                  <button
                    onClick={togglePlay}
                    className="w-10 h-10 rounded-full bg-white text-slate-950 flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <button className="text-slate-400 hover:text-white transition-colors"><Share2 className="w-4 h-4" /></button>
                </div>
                <div className="w-full flex items-center gap-3">
                  <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden cursor-pointer relative" onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    seek((x / rect.width) * 100);
                  }}>
                    <motion.div
                      className="absolute top-0 left-0 h-full bg-brand-blue"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 flex-1 justify-end">
                <Volume2 className="w-4 h-4 text-slate-400" />
                <button onClick={() => playSong(currentSong)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
