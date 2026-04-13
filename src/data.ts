export interface Song {
  id: string;
  title: string;
  genre: string;
  coverUrl: string;
  audioUrl: string;
  featured?: boolean;
}

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  videoUrl: string;
}

export interface Event {
  id: string;
  name: string;
  date: string; // ISO format
  location: string;
  ticketUrl: string;
}

export interface Project {
  id: string;
  title: string;
  releaseDate: string; // ISO format
  type: 'Album' | 'Single' | 'EP';
  coverUrl: string;
  comingSoon: boolean;
}

export const artistData = {
  name: "Blue Kiyz",
  tagline: "Producer • Singer • Creative Vision",
  bio: "Blue Kiyz is a multi-talented producer and singer pushing the boundaries of modern sound. With a focus on futuristic textures and soulful melodies, Blue Kiyz creates immersive sonic experiences that resonate globally.",
  skills: ["Music Production", "Vocal Performance", "Songwriting"],
  stats: {
    totalSongs: 24,
    totalPlays: "1.2M+",
    projectsReleased: 5
  },
  socials: {
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    tiktok: "https://tiktok.com"
  }
};

export const songs: Song[] = [
  {
    id: "1",
    title: "Midnight Echoes",
    genre: "Electronic / R&B",
    coverUrl: "https://picsum.photos/seed/midnight/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    featured: true
  },
  {
    id: "2",
    title: "Neon Horizon",
    genre: "Synthwave",
    coverUrl: "https://picsum.photos/seed/neon/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: "3",
    title: "Blue Waves",
    genre: "Ambient",
    coverUrl: "https://picsum.photos/seed/waves/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: "4",
    title: "Cyber Heart",
    genre: "Pop",
    coverUrl: "https://picsum.photos/seed/cyber/400/400",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }
];

export const videos: Video[] = [
  {
    id: "1",
    title: "Midnight Echoes (Official Music Video)",
    thumbnailUrl: "https://picsum.photos/seed/vid1/640/360",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Example embed
  },
  {
    id: "2",
    title: "Live at Neon City",
    thumbnailUrl: "https://picsum.photos/seed/vid2/640/360",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
];

export const events: Event[] = [
  {
    id: "1",
    name: "Neon Nights Tour",
    date: "2026-06-15T20:00:00Z",
    location: "London, UK",
    ticketUrl: "#"
  },
  {
    id: "2",
    name: "Blue Horizon Festival",
    date: "2026-07-22T18:00:00Z",
    location: "Berlin, DE",
    ticketUrl: "#"
  }
];

export const upcomingProjects: Project[] = [
  {
    id: "1",
    title: "Stellar Drift",
    releaseDate: "2026-08-10T00:00:00Z",
    type: "Album",
    coverUrl: "https://picsum.photos/seed/stellar/400/400",
    comingSoon: true
  }
];
