import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useData } from '../DataContext';
import { Calendar, MapPin, Ticket, Clock, ArrowRight, Sparkles } from 'lucide-react';

const Countdown: React.FC<{ targetDate: string }> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="text-center">
          <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-3 min-w-[60px]">
            <span className="text-xl font-display font-black text-brand-blue">{value}</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-slate-500 mt-2 block">{label}</span>
        </div>
      ))}
    </div>
  );
};

export const EventsSection: React.FC = () => {
  const { events } = useData();
  const nextEvent = events[0];

  if (!nextEvent) return null;

  return (
    <section id="events" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Upcoming Shows */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">Live</h2>
            <h3 className="text-5xl font-display font-bold mb-12">Upcoming Shows</h3>
            
            <div className="space-y-6">
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="group bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-brand-blue/30 transition-all"
                >
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    <div className="bg-brand-blue/10 text-brand-blue p-4 rounded-xl text-center min-w-[80px]">
                      <p className="text-xs uppercase font-bold">{new Date(event.date).toLocaleString('default', { month: 'short' })}</p>
                      <p className="text-2xl font-display font-black">{new Date(event.date).getDate()}</p>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{event.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href={event.ticketUrl}
                    className="w-full md:w-auto bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-8 py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-blue dark:hover:bg-brand-blue dark:hover:text-white transition-all"
                  >
                    GET TICKETS <Ticket className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Countdown Card */}
          <div className="lg:col-span-1">
            <div className="bg-brand-blue rounded-3xl p-8 text-white h-full flex flex-col justify-between relative overflow-hidden shadow-2xl shadow-brand-blue/30">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Sparkles className="w-24 h-24" />
              </div>
              
              <div className="relative z-10">
                <h4 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-80">Next Appearance</h4>
                <p className="text-3xl font-display font-bold mb-2">{nextEvent.name}</p>
                <p className="text-sm opacity-80 mb-8">{nextEvent.location}</p>
              </div>

              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest mb-4 opacity-80">Starts In</p>
                <Countdown targetDate={nextEvent.date} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const UpcomingProjects: React.FC = () => {
  const { projects } = useData();
  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">Future</h2>
            <h3 className="text-5xl font-display font-bold">Upcoming Projects</h3>
          </div>
          <div className="flex items-center gap-2 text-brand-blue font-bold">
            STAY TUNED <ArrowRight className="w-5 h-5" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 rounded-3xl p-8 border border-white/10 flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="w-48 h-48 rounded-2xl overflow-hidden relative flex-shrink-0">
                <img
                  src={project.coverUrl}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-blue text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Coming Soon
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <p className="text-brand-blue text-xs font-bold uppercase tracking-widest mb-2">{project.type}</p>
                <h4 className="text-3xl font-display font-bold mb-4">{project.title}</h4>
                <div className="flex justify-center md:justify-start">
                  <Countdown targetDate={project.releaseDate} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
