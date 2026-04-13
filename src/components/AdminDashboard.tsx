import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../AuthContext';
import { useData } from '../DataContext';
import { 
  LayoutDashboard, Music, Video, Calendar, 
  Rocket, User, LogOut, Plus, Trash2, 
  Edit2, Save, X, CheckCircle2, AlertCircle 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SuccessToast: React.FC<{ message: string; onClear: () => void }> = ({ message, onClear }) => {
  React.useEffect(() => {
    const timer = setTimeout(onClear, 3000);
    return () => clearTimeout(timer);
  }, [onClear]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed bottom-8 right-8 bg-green-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 z-[100]"
    >
      <CheckCircle2 className="w-5 h-5" />
      <span className="font-bold">{message}</span>
    </motion.div>
  );
};

export const AdminDashboard: React.FC = () => {
  const { logout } = useAuth();
  const { 
    artistData, songs, videos, events, projects,
    updateArtistData, addSong, deleteSong,
    addVideo, deleteVideo, addEvent, deleteEvent,
    addProject, deleteProject
  } = useData();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState('');

  const showToast = (msg: string) => setToast(msg);

  const handleLogout = () => {
    logout();
    navigate('/bluekiyz@go');
  };

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'music', icon: Music, label: 'Music' },
    { id: 'videos', icon: Video, label: 'Videos' },
    { id: 'events', icon: Calendar, label: 'Events' },
    { id: 'projects', icon: Rocket, label: 'Projects' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-white/10 flex flex-col fixed h-full z-20">
        <div className="p-8">
          <h2 className="text-xl font-display font-black text-brand-blue tracking-tighter">BK ADMIN</h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === item.id 
                  ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-12">
        <header className="mb-12 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-display font-black tracking-tight capitalize">{activeTab}</h1>
            <p className="text-slate-500 text-sm mt-1">Manage your website content and artist profile.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold">{artistData.name}</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue font-bold">
              BK
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && <DashboardOverview stats={{ songs: songs.length, videos: videos.length, events: events.length }} />}
            {activeTab === 'music' && <MusicManager songs={songs} onAdd={addSong} onDelete={deleteSong} onToast={showToast} />}
            {activeTab === 'videos' && <VideoManager videos={videos} onAdd={addVideo} onDelete={deleteVideo} onToast={showToast} />}
            {activeTab === 'events' && <EventManager events={events} onAdd={addEvent} onDelete={deleteEvent} onToast={showToast} />}
            {activeTab === 'projects' && <ProjectManager projects={projects} onAdd={addProject} onDelete={deleteProject} onToast={showToast} />}
            {activeTab === 'profile' && <ProfileManager artistData={artistData} onUpdate={updateArtistData} onToast={showToast} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {toast && <SuccessToast message={toast} onClear={() => setToast('')} />}
      </AnimatePresence>
    </div>
  );
};

const DashboardOverview: React.FC<{ stats: any }> = ({ stats }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm">
      <Music className="w-8 h-8 text-brand-blue mb-4" />
      <p className="text-4xl font-display font-black">{stats.songs}</p>
      <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mt-1">Total Songs</p>
    </div>
    <div className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm">
      <Video className="w-8 h-8 text-brand-blue mb-4" />
      <p className="text-4xl font-display font-black">{stats.videos}</p>
      <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mt-1">Music Videos</p>
    </div>
    <div className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-sm">
      <Calendar className="w-8 h-8 text-brand-blue mb-4" />
      <p className="text-4xl font-display font-black">{stats.events}</p>
      <p className="text-sm text-slate-500 uppercase tracking-widest font-bold mt-1">Upcoming Shows</p>
    </div>
  </div>
);

const MusicManager: React.FC<{ songs: any[]; onAdd: any; onDelete: any; onToast: any }> = ({ songs, onAdd, onDelete, onToast }) => {
  const [showForm, setShowForm] = useState(false);
  const [newSong, setNewSong] = useState({ title: '', genre: '', coverUrl: '', audioUrl: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ ...newSong, id: Date.now().toString() });
    setNewSong({ title: '', genre: '', coverUrl: '', audioUrl: '' });
    setShowForm(false);
    onToast('Song added successfully');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Tracks</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-brand-blue text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-brand-blue-dark transition-all"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add New Song'}
        </button>
      </div>

      {showForm && (
        <motion.form 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Title</label>
              <input 
                type="text" required value={newSong.title} 
                onChange={e => setNewSong({...newSong, title: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Genre</label>
              <input 
                type="text" required value={newSong.genre}
                onChange={e => setNewSong({...newSong, genre: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Cover Image URL</label>
              <input 
                type="url" required value={newSong.coverUrl}
                onChange={e => setNewSong({...newSong, coverUrl: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Audio URL</label>
              <input 
                type="url" required value={newSong.audioUrl}
                onChange={e => setNewSong({...newSong, audioUrl: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3"
              />
            </div>
          </div>
          <button type="submit" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold">SAVE SONG</button>
        </motion.form>
      )}

      <div className="grid grid-cols-1 gap-4">
        {songs.map(song => (
          <div key={song.id} className="bg-white dark:bg-white/5 p-4 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={song.coverUrl} className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <p className="font-bold">{song.title}</p>
                <p className="text-xs text-slate-500">{song.genre}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 text-slate-400 hover:text-brand-blue"><Edit2 className="w-5 h-5" /></button>
              <button 
                onClick={() => { if(confirm('Delete this song?')) { onDelete(song.id); onToast('Song deleted'); } }}
                className="p-2 text-slate-400 hover:text-red-500"
              ><Trash2 className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const VideoManager: React.FC<{ videos: any[]; onAdd: any; onDelete: any; onToast: any }> = ({ videos, onAdd, onDelete, onToast }) => {
  const [showForm, setShowForm] = useState(false);
  const [newVideo, setNewVideo] = useState({ title: '', thumbnailUrl: '', videoUrl: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ ...newVideo, id: Date.now().toString() });
    setNewVideo({ title: '', thumbnailUrl: '', videoUrl: '' });
    setShowForm(false);
    onToast('Video added successfully');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Videos</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-brand-blue text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add Video'}
        </button>
      </div>

      {showForm && (
        <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-6">
          <div className="space-y-4">
            <input placeholder="Video Title" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newVideo.title} onChange={e => setNewVideo({...newVideo, title: e.target.value})} />
            <input placeholder="Thumbnail URL" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newVideo.thumbnailUrl} onChange={e => setNewVideo({...newVideo, thumbnailUrl: e.target.value})} />
            <input placeholder="YouTube Embed URL" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newVideo.videoUrl} onChange={e => setNewVideo({...newVideo, videoUrl: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold">SAVE VIDEO</button>
        </motion.form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map(video => (
          <div key={video.id} className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
            <img src={video.thumbnailUrl} className="w-full aspect-video object-cover" />
            <div className="p-4 flex justify-between items-center">
              <p className="font-bold truncate mr-4">{video.title}</p>
              <button onClick={() => { if(confirm('Delete video?')) { onDelete(video.id); onToast('Video deleted'); } }} className="text-red-500"><Trash2 className="w-5 h-5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const EventManager: React.FC<{ events: any[]; onAdd: any; onDelete: any; onToast: any }> = ({ events, onAdd, onDelete, onToast }) => {
  const [showForm, setShowForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ name: '', date: '', location: '', ticketUrl: '#' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ ...newEvent, id: Date.now().toString() });
    setNewEvent({ name: '', date: '', location: '', ticketUrl: '#' });
    setShowForm(false);
    onToast('Event added successfully');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Events</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-brand-blue text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add Event'}
        </button>
      </div>

      {showForm && (
        <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input placeholder="Event Name" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newEvent.name} onChange={e => setNewEvent({...newEvent, name: e.target.value})} />
            <input type="datetime-local" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} />
            <input placeholder="Location" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} />
            <input placeholder="Ticket URL" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newEvent.ticketUrl} onChange={e => setNewEvent({...newEvent, ticketUrl: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold">SAVE EVENT</button>
        </motion.form>
      )}

      <div className="space-y-4">
        {events.map(event => (
          <div key={event.id} className="bg-white dark:bg-white/5 p-6 rounded-2xl border border-slate-200 dark:border-white/10 flex justify-between items-center">
            <div>
              <p className="font-bold text-lg">{event.name}</p>
              <p className="text-sm text-slate-500">{new Date(event.date).toLocaleDateString()} • {event.location}</p>
            </div>
            <button onClick={() => { if(confirm('Delete event?')) { onDelete(event.id); onToast('Event deleted'); } }} className="text-red-500"><Trash2 className="w-5 h-5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectManager: React.FC<{ projects: any[]; onAdd: any; onDelete: any; onToast: any }> = ({ projects, onAdd, onDelete, onToast }) => {
  const [showForm, setShowForm] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', releaseDate: '', type: 'Album', coverUrl: '', comingSoon: true });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ ...newProject, id: Date.now().toString() });
    setShowForm(false);
    onToast('Project added successfully');
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Upcoming Projects</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-brand-blue text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add Project'}
        </button>
      </div>

      {showForm && (
        <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input placeholder="Project Title" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newProject.title} onChange={e => setNewProject({...newProject, title: e.target.value})} />
            <input type="date" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newProject.releaseDate} onChange={e => setNewProject({...newProject, releaseDate: e.target.value})} />
            <select className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newProject.type} onChange={e => setNewProject({...newProject, type: e.target.value as any})}>
              <option>Album</option>
              <option>EP</option>
              <option>Single</option>
            </select>
            <input placeholder="Cover URL" required className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3" value={newProject.coverUrl} onChange={e => setNewProject({...newProject, coverUrl: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold">SAVE PROJECT</button>
        </motion.form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-white dark:bg-white/5 p-6 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center gap-6">
            <img src={project.coverUrl} className="w-20 h-20 rounded-xl object-cover" />
            <div className="flex-1">
              <p className="font-bold text-lg">{project.title}</p>
              <p className="text-sm text-slate-500">{project.type} • {new Date(project.releaseDate).toLocaleDateString()}</p>
            </div>
            <button onClick={() => { if(confirm('Delete project?')) { onDelete(project.id); onToast('Project deleted'); } }} className="text-red-500"><Trash2 className="w-5 h-5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProfileManager: React.FC<{ artistData: any; onUpdate: any; onToast: any }> = ({ artistData, onUpdate, onToast }) => {
  const [data, setData] = useState(artistData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(data);
    onToast('Profile updated successfully');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
      <div className="bg-white dark:bg-white/5 p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Artist Name</label>
          <input 
            type="text" required value={data.name}
            onChange={e => setData({...data, name: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Tagline</label>
          <input 
            type="text" required value={data.tagline}
            onChange={e => setData({...data, tagline: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Bio</label>
          <textarea 
            rows={6} required value={data.bio}
            onChange={e => setData({...data, bio: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 resize-none"
          />
        </div>
        <button type="submit" className="w-full bg-brand-blue text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2">
          <Save className="w-5 h-5" /> SAVE PROFILE CHANGES
        </button>
      </div>
    </form>
  );
};
