export interface MusicArtist {
  id: string;
  name: string;
  role: string;
  genres: string[];
  photo: string;
  bio: string;
  matchedFilms: string[];
  likes: number;
}

export const MUSIC_ARTISTS: MusicArtist[] = [
  {
    id: "benny-dayal",
    name: "Benny Dayal",
    role: "Playback Singer & Performer",
    genres: ["Indie Pop", "Film Score", "Funk"],
    photo: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80",
    bio: "Renowned Indian playback singer famous for high-energy hits across Telugu, Tamil, and Hindi cinema.",
    matchedFilms: ["bommarillu", "anand", "happy-days"],
    likes: 1240
  },
  {
    id: "amit-trivedi",
    name: "Amit Trivedi",
    role: "Music Director & Composer",
    genres: ["Contemporary Folk", "Fusion", "Orchestral"],
    photo: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80",
    bio: "Visionary composer celebrated for soulful acoustic arrangements and eclectic instrumental layering.",
    matchedFilms: ["bommarillu", "andhadhun", "co-kancharapalem"],
    likes: 3410
  },
  {
    id: "devi-sri-prasad",
    name: "Devi Sri Prasad (DSP)",
    role: "Music Director & Songwriter",
    genres: ["Mass Beats", "Romantic Melodies", "Rock"],
    photo: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80",
    bio: "The musical powerhouse behind Bommarillu, Nuvvostanante Nenoddantana, and Pushpa.",
    matchedFilms: ["bommarillu", "nuvvostanante-nenoddantana"],
    likes: 5820
  },
  {
    id: "naresh-iyer",
    name: "Naresh Iyer",
    role: "Playback Singer",
    genres: ["Melody", "Acoustic", "Semi-Classical"],
    photo: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80",
    bio: "National Award-winning vocalist known for heartfelt romantic anthems and gentle acoustic ballads.",
    matchedFilms: ["bommarillu", "happy-days"],
    likes: 980
  },
  {
    id: "mohit-chauhan",
    name: "Mohit Chauhan",
    role: "Folk Rock & Playback Singer",
    genres: ["Folk Rock", "Sufi", "Romantic"],
    photo: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=400&q=80",
    bio: "Legendary voice of Rockstar, Tamasha, and Silk Route, celebrated for melancholic acoustic tones.",
    matchedFilms: ["anand", "kumbalangi-nights"],
    likes: 4120
  },
  {
    id: "arijit-singh",
    name: "Arijit Singh",
    role: "Singer & Music Producer",
    genres: ["Soul", "Romantic Ballads", "Sufi"],
    photo: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=400&q=80",
    bio: "The defining voice of modern Indian cinema with global acclaim for emotive, transcendent vocals.",
    matchedFilms: ["jersey", "andhadhun"],
    likes: 8900
  },
  {
    id: "anirudh-ravichander",
    name: "Anirudh Ravichander",
    role: "Composer & Record Producer",
    genres: ["Electronic", "Viral Beats", "Cinematic"],
    photo: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?auto=format&fit=crop&w=400&q=80",
    bio: "Sensational modern maestro behind Vikram, Master, Leo, and high-energy EDM orchestra scores.",
    matchedFilms: ["vikram-vedha", "kaithi"],
    likes: 9240
  },
  {
    id: "sushin-shyam",
    name: "Sushin Shyam",
    role: "Music Composer & Producer",
    genres: ["Ambient", "Dark Wave", "Synth Folk"],
    photo: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=400&q=80",
    bio: "The sonic architect of modern Malayalam cinema, producing cult soundtracks for Manjummel Boys & Kumbalangi Nights.",
    matchedFilms: ["kumbalangi-nights", "manjummel-boys", "anjaam-pathiraa"],
    likes: 4780
  }
];

export interface CuratedList {
  id: string;
  title: string;
  description: string;
  vibe: string;
  itemCount: number;
  avgRating: number;
  authorHandle: string;
  authorAvatar: string;
  likes: number;
  timeAgo: string;
  movieIds: string[];
}

export const CURATED_LISTS: CuratedList[] = [
  {
    id: "cerebral-mind-benders",
    title: "Cerebral Mind-Benders & Nonlinear Twists",
    description: "Intricately plotted psychological thrillers that challenge linear time, memory deception, and forensic deduction.",
    vibe: "Cerebral",
    itemCount: 6,
    avgRating: 8.5,
    authorHandle: "@nolan_detective",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
    likes: 142,
    timeAgo: "3 days ago",
    movieIds: ["inception", "agent-sai-srinivasa-athreya", "kahaani", "drishyam-malayalam", "badla"]
  },
  {
    id: "high-octane-neo-noir",
    title: "High-Octane Neo-Noir & Relentless Action",
    description: "Atmospheric underworld sagas and adrenaline-fueled police investigations driven by iconic hero showdowns.",
    vibe: "Adrenaline",
    itemCount: 5,
    avgRating: 8.6,
    authorHandle: "@lokesh_cinematic",
    authorAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80",
    likes: 98,
    timeAgo: "1 week ago",
    movieIds: ["vikram", "kaithi", "the-dark-knight", "ratsasan", "vikram-vedha"]
  },
  {
    id: "telugu-wholesome-classics",
    title: "Golden Coming-of-Age & Wholesome Romances",
    description: "Heartfelt romances that shaped Telugu & Indian cinema with warmth, unforgettable families, and evergreen melodies.",
    vibe: "Heartfelt",
    itemCount: 5,
    avgRating: 8.3,
    authorHandle: "@telugu_cinephile",
    authorAvatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=120&q=80",
    likes: 84,
    timeAgo: "2 weeks ago",
    movieIds: ["bommarillu", "anand", "nuvvostanante-nenoddantana", "happy-days", "jersey"]
  },
  {
    id: "cosmic-sci-fi-odyssey",
    title: "Cosmic Dimensions & Deep Space Odyssey",
    description: "Transcendent explorations of black holes, temporal physics, artificial intelligence, and existential wonder.",
    vibe: "Cosmic Sci-Fi",
    itemCount: 4,
    avgRating: 8.7,
    authorHandle: "@interstellar_lab",
    authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80",
    likes: 126,
    timeAgo: "1 month ago",
    movieIds: ["interstellar", "inception", "the-matrix", "agent-sai-srinivasa-athreya"]
  }
];
