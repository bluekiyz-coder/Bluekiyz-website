import React from 'react';
import { motion } from 'motion/react';
import { ContactSection } from './ContactSection';
import { ArrowLeft, Calendar, Star, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const BookingPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-brand-blue font-bold mb-12 hover:gap-3 transition-all">
          <ArrowLeft className="w-5 h-5" /> BACK TO HOME
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-6xl font-display font-black mb-8 tracking-tighter">
                Book <span className="text-brand-blue">Blue Kiyz</span> for Your Event
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 leading-relaxed">
                Take your project or event to the next level with professional production and performance. 
                Available for live shows, studio sessions, and creative collaborations worldwide.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div className="p-8 bg-slate-50 dark:bg-white/5 rounded-3xl border border-slate-100 dark:border-white/10">
                  <Star className="w-8 h-8 text-brand-blue mb-6" />
                  <h4 className="text-xl font-bold mb-4">Premium Quality</h4>
                  <p className="text-slate-500 text-sm">Industry-standard production and high-energy vocal performances guaranteed.</p>
                </div>
                <div className="p-8 bg-slate-50 dark:bg-white/5 rounded-3xl border border-slate-100 dark:border-white/10">
                  <Zap className="w-8 h-8 text-brand-blue mb-6" />
                  <h4 className="text-xl font-bold mb-4">Fast Turnaround</h4>
                  <p className="text-slate-500 text-sm">Efficient workflow for studio sessions and project collaborations.</p>
                </div>
                <div className="p-8 bg-slate-50 dark:bg-white/5 rounded-3xl border border-slate-100 dark:border-white/10">
                  <Calendar className="w-8 h-8 text-brand-blue mb-6" />
                  <h4 className="text-xl font-bold mb-4">Flexible Scheduling</h4>
                  <p className="text-slate-500 text-sm">Open to international travel and remote digital collaborations.</p>
                </div>
                <div className="p-8 bg-slate-50 dark:bg-white/5 rounded-3xl border border-slate-100 dark:border-white/10">
                  <ShieldCheck className="w-8 h-8 text-brand-blue mb-6" />
                  <h4 className="text-xl font-bold mb-4">Professionalism</h4>
                  <p className="text-slate-500 text-sm">Reliable communication and clear contract terms for all bookings.</p>
                </div>
              </div>

              <ContactSection />
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32 glass dark:glass-dark p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl">
              <h3 className="text-2xl font-display font-bold mb-6">Booking Info</h3>
              <ul className="space-y-6">
                <li className="flex justify-between items-center pb-4 border-bottom border-slate-100 dark:border-white/5">
                  <span className="text-slate-500 text-sm">Performance Fee</span>
                  <span className="font-bold">Contact for Quote</span>
                </li>
                <li className="flex justify-between items-center pb-4 border-bottom border-slate-100 dark:border-white/5">
                  <span className="text-slate-500 text-sm">Studio Session</span>
                  <span className="font-bold">Starting at $500</span>
                </li>
                <li className="flex justify-between items-center pb-4 border-bottom border-slate-100 dark:border-white/5">
                  <span className="text-slate-500 text-sm">Travel Requirements</span>
                  <span className="font-bold">Flights + Hotel</span>
                </li>
              </ul>
              <div className="mt-8 p-6 bg-brand-blue/10 rounded-2xl">
                <p className="text-xs text-brand-blue font-bold uppercase tracking-widest mb-2">Direct Contact</p>
                <p className="text-lg font-bold">bookings@bluekiyz.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
