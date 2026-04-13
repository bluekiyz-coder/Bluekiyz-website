import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useData } from '../DataContext';
import { Send, Mail, MessageSquare, Heart, Share2, Instagram, Youtube, Music2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { artistData } = useData();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">Connect</h2>
            <h3 className="text-5xl font-display font-bold mb-8">Get in Touch</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-md">
              For bookings, collaborations, or just to say hi, feel free to reach out. I'm always open to new creative visions.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-slate-500 tracking-widest">Email</p>
                  <p className="text-lg font-bold">hello@bluekiyz.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs uppercase font-bold text-slate-500 tracking-widest">Socials</p>
                  <div className="flex gap-4 mt-2">
                    <a href={artistData.socials.instagram} className="text-slate-400 hover:text-brand-blue transition-colors"><Instagram className="w-5 h-5" /></a>
                    <a href={artistData.socials.youtube} className="text-slate-400 hover:text-brand-blue transition-colors"><Youtube className="w-5 h-5" /></a>
                    <a href={artistData.socials.tiktok} className="text-slate-400 hover:text-brand-blue transition-colors"><Music2 className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-slate-50 dark:bg-white/5 p-8 md:p-12 rounded-3xl border border-slate-100 dark:border-white/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-blue transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${submitted ? 'bg-green-500 text-white' : 'bg-brand-blue text-white hover:bg-brand-blue-dark shadow-xl shadow-brand-blue/20'}`}
              >
                {submitted ? 'MESSAGE SENT!' : 'SEND MESSAGE'}
                <Send className={`w-5 h-5 ${submitted ? 'hidden' : ''}`} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FanEngagement: React.FC = () => {
  const [feedback, setFeedback] = useState('');
  const [comments, setComments] = useState([
    { id: 1, user: 'Alex', text: 'Midnight Echoes is on repeat! 🔥', likes: 24 },
    { id: 2, user: 'Sarah', text: 'Can\'t wait for the London show!', likes: 12 },
  ]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setComments([{ id: Date.now(), user: 'Fan', text: feedback, likes: 0 }, ...comments]);
    setFeedback('');
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-blue mb-4">Community</h2>
          <h3 className="text-5xl font-display font-bold">Fan Feedback</h3>
        </div>

        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleAddComment} className="mb-12 flex gap-4">
            <input
              type="text"
              placeholder="Leave a message for Blue Kiyz..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="flex-1 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-brand-blue"
            />
            <button className="bg-brand-blue text-white px-8 py-4 rounded-full font-bold hover:bg-brand-blue-dark transition-colors">
              POST
            </button>
          </form>

          <div className="space-y-6">
            {comments.map((comment) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-white/5 p-6 rounded-2xl border border-slate-100 dark:border-white/10 flex justify-between items-start"
              >
                <div>
                  <p className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2">{comment.user}</p>
                  <p className="text-slate-700 dark:text-slate-300">{comment.text}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" /> {comment.likes}
                  </button>
                  <button className="text-slate-500 hover:text-brand-blue transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
