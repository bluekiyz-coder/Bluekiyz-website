import React, { createContext, useContext, useState, useEffect } from 'react';
import { Song, Video, Event, Project, artistData as initialArtistData, songs as initialSongs, videos as initialVideos, events as initialEvents, upcomingProjects as initialProjects } from './data';

interface DataContextType {
  artistData: typeof initialArtistData;
  songs: Song[];
  videos: Video[];
  events: Event[];
  projects: Project[];
  updateArtistData: (data: typeof initialArtistData) => void;
  addSong: (song: Song) => void;
  updateSong: (song: Song) => void;
  deleteSong: (id: string) => void;
  addVideo: (video: Video) => void;
  deleteVideo: (id: string) => void;
  addEvent: (event: Event) => void;
  updateEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
}

const DataContext = createContext<DataContextType | null>(null);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [artistData, setArtistData] = useState(() => {
    const saved = localStorage.getItem('bk_artistData');
    return saved ? JSON.parse(saved) : initialArtistData;
  });

  const [songs, setSongs] = useState<Song[]>(() => {
    const saved = localStorage.getItem('bk_songs');
    return saved ? JSON.parse(saved) : initialSongs;
  });

  const [videos, setVideos] = useState<Video[]>(() => {
    const saved = localStorage.getItem('bk_videos');
    return saved ? JSON.parse(saved) : initialVideos;
  });

  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem('bk_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('bk_projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  useEffect(() => {
    localStorage.setItem('bk_artistData', JSON.stringify(artistData));
    localStorage.setItem('bk_songs', JSON.stringify(songs));
    localStorage.setItem('bk_videos', JSON.stringify(videos));
    localStorage.setItem('bk_events', JSON.stringify(events));
    localStorage.setItem('bk_projects', JSON.stringify(projects));
  }, [artistData, songs, videos, events, projects]);

  const updateArtistData = (data: typeof initialArtistData) => setArtistData(data);
  
  const addSong = (song: Song) => setSongs([...songs, song]);
  const updateSong = (song: Song) => setSongs(songs.map(s => s.id === song.id ? song : s));
  const deleteSong = (id: string) => setSongs(songs.filter(s => s.id !== id));

  const addVideo = (video: Video) => setVideos([...videos, video]);
  const deleteVideo = (id: string) => setVideos(videos.filter(v => v.id !== id));

  const addEvent = (event: Event) => setEvents([...events, event]);
  const updateEvent = (event: Event) => setEvents(events.map(e => e.id === event.id ? event : e));
  const deleteEvent = (id: string) => setEvents(events.filter(e => e.id !== id));

  const addProject = (project: Project) => setProjects([...projects, project]);
  const deleteProject = (id: string) => setProjects(projects.filter(p => p.id !== id));

  return (
    <DataContext.Provider value={{
      artistData, songs, videos, events, projects,
      updateArtistData, addSong, updateSong, deleteSong,
      addVideo, deleteVideo, addEvent, updateEvent, deleteEvent,
      addProject, deleteProject
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
