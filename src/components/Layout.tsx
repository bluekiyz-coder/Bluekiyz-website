import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun, Music } from 'lucide-react';
import { useData } from '../DataContext';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { artistData } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Music', path: '#music' },
    { name: 'Videos', path: '#videos' },
    { name: 'Events', path: '#events' },
    { name: 'Contact', path: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-dark py-3 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-brand-blue flex items-center gap-2">
          <Music className="w-6 h-6" />
          {artistData.name.toUpperCase()}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-sm font-medium hover:text-brand-blue transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full hover:bg-brand-blue/10 transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <Link
            to="/bluekiyz_go"
            className="bg-brand-blue hover:bg-brand-blue-dark text-white px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105"
          >
            BOOK ME
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setIsDark(!isDark)}>
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full glass-dark border-t border-white/10 p-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-bold uppercase tracking-widest hover:text-brand-blue"
              >
                {link.name}
              </a>
            ))}
            <Link
              to="/bluekiyz_go"
              onClick={() => setIsOpen(false)}
              className="bg-brand-blue text-white text-center py-3 rounded-full font-bold"
            >
              BOOK ME
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer: React.FC = () => {
  const { artistData } = useData();
  return (
    <footer className="bg-slate-950 text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-2xl font-display font-bold text-brand-blue mb-4">{artistData.name}</h3>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            {artistData.tagline}. Pushing the boundaries of futuristic sound and creative vision.
          </p>
        </div>
        
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm text-slate-400">
            <li><a href="#music" className="hover:text-brand-blue transition-colors">Music</a></li>
            <li><a href="#videos" className="hover:text-brand-blue transition-colors">Videos</a></li>
            <li><a href="#events" className="hover:text-brand-blue transition-colors">Events</a></li>
            <li><Link to="/bluekiyz_go" className="hover:text-brand-blue transition-colors">Booking</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h4>
          <p className="text-xs text-slate-500 mb-4">Get the latest updates on new releases and shows.</p>
          <form className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-brand-blue"
            />
            <button className="bg-brand-blue text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-brand-blue-dark transition-colors">
              JOIN
            </button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} {artistData.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <a href={artistData.socials.instagram} className="text-slate-400 hover:text-white transition-colors">Instagram</a>
          <a href={artistData.socials.youtube} className="text-slate-400 hover:text-white transition-colors">YouTube</a>
          <a href={artistData.socials.tiktok} className="text-slate-400 hover:text-white transition-colors">TikTok</a>
        </div>
      </div>
    </footer>
  );
};
