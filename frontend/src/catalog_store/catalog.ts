import type { Movie, MovieLanguage } from '../types';

export const ALL_LANGUAGES: MovieLanguage[] = ["Telugu", "Tamil", "Malayalam", "Hindi", "English"];

export const ALL_GENRES: string[] = [
  "Mystery",
  "Thriller",
  "Crime",
  "Action",
  "Drama",
  "Comedy",
  "Adventure",
  "Sci-Fi",
  "Sports",
  "Romance",
  "Fantasy"
];

export const ALL_MOODS: string[] = [
  "Cerebral",
  "Tension-Filled",
  "Unsettling",
  "Adrenaline",
  "Gritty",
  "Heartfelt",
  "Uplifting",
  "Melancholic"
];

export const MOVIES: Movie[] = [
  {
    "id": "kalki-2898-ad",
    "title": "Kalki 2898 AD",
    "year": 2024,
    "language": "Telugu",
    "runtime": "3h 01m",
    "director": "Nag Ashwin",
    "genres": [
      "Sci-Fi",
      "Action",
      "Adventure"
    ],
    "themes": [
      "dystopian future",
      "hindu mythology",
      "reincarnation",
      "kalki avatar",
      "cyberpunk complex",
      "ashwatthama immortality",
      "bounty hunter"
    ],
    "mood": [
      "Adrenaline",
      "Cerebral"
    ],
    "overview": "In a post-apocalyptic desert city ruled by a totalitarian god-king, an immortal warrior awaits the birth of the tenth avatar to protect a pregnant rebel bearing humanity's last light.",
    "poster": "https://image.tmdb.org/t/p/w500/rstcAnBeCkxNQjNp3YXrF6IP1tW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/stKGOm8dHWu2I1xDuq9Yt3zX9w.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=eWI9voiOt_k",
    "trailerYoutubeId": "eWI9voiOt_k",
    "featured": true,
    "rating": 8.4,
    "voteCount": "92.4k",
    "colorAccent": "#F59E0B",
    "marqueeGlow": "rgba(245, 158, 11, 0.4)"
  },
  {
    "id": "salaar-part-1",
    "title": "Salaar: Part 1 - Ceasefire",
    "year": 2023,
    "language": "Telugu",
    "runtime": "2h 55m",
    "director": "Prashanth Neel",
    "genres": [
      "Action",
      "Crime",
      "Thriller"
    ],
    "themes": [
      "dystopian kingdom khansaar",
      "childhood oath",
      "brotherhood betrayal",
      "brutal rebellion",
      "tribal hierarchy",
      "rebel warlord"
    ],
    "mood": [
      "Adrenaline",
      "Gritty"
    ],
    "overview": "A blood-soaked bond of childhood friendship pits a quiet, exiled powerhouse against rival royal cartels vying for absolute tyranny over the fortress sovereign kingdom of Khansaar.",
    "poster": "https://image.tmdb.org/t/p/w500/wjyUcWRVvXaZQ4iahA3TNvrsDls.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wjyUcWRVvXaZQ4iahA3TNvrsDls.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=9Im1q4gvk1M",
    "trailerYoutubeId": "9Im1q4gvk1M",
    "featured": true,
    "rating": 8.3,
    "voteCount": "74.1k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.4)"
  },
  {
    "id": "hanu-man",
    "title": "Hanu-Man",
    "year": 2024,
    "language": "Telugu",
    "runtime": "2h 38m",
    "director": "Prasanth Varma",
    "genres": [
      "Action",
      "Adventure",
      "Fantasy"
    ],
    "themes": [
      "underdog superhero",
      "mythological jewel",
      "village savior",
      "ancient lord hanuman power",
      "prasanth varma cinematic universe"
    ],
    "mood": [
      "Uplifting",
      "Adrenaline"
    ],
    "overview": "A petty thief from the fictional village of Anjanadri gains extraordinary cosmic superpowers through a celestial gem imbued with the blood of Lord Hanuman, rising to protect his people.",
    "poster": "https://image.tmdb.org/t/p/w500/m1zq48rWSXxplzoJR8YtbXWnnHM.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/m1zq48rWSXxplzoJR8YtbXWnnHM.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=2IXNyRSXQuw",
    "trailerYoutubeId": "2IXNyRSXQuw",
    "featured": true,
    "rating": 8.2,
    "voteCount": "58.0k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.35)"
  },
  {
    "id": "agent-sai-srinivasa-athreya",
    "title": "Agent Sai Srinivasa Athreya",
    "year": 2019,
    "language": "Telugu",
    "runtime": "2h 28m",
    "director": "Swaroop RSJ",
    "genres": [
      "Mystery",
      "Thriller",
      "Crime",
      "Comedy"
    ],
    "themes": [
      "investigation",
      "unidentified bodies",
      "forensic clues",
      "detective procedural",
      "twist ending",
      "underdog detective"
    ],
    "mood": [
      "Cerebral",
      "Tension-Filled"
    ],
    "overview": "A brilliant but eccentric Nellore detective running a tiny agency stumbles upon an ominous racket involving unclaimed bodies along railway tracks, unravelling a dense web of institutional crime.",
    "poster": "https://image.tmdb.org/t/p/w500/jMVfhhWfHLawVp3kd55KBy3VBsW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jMVfhhWfHLawVp3kd55KBy3VBsW.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=6mX0ZfG2-0c",
    "trailerYoutubeId": "6mX0ZfG2-0c",
    "featured": true,
    "rating": 8.4,
    "voteCount": "42.8k",
    "colorAccent": "#E11D48",
    "marqueeGlow": "rgba(225, 29, 72, 0.35)"
  },
  {
    "id": "goodachari",
    "title": "Goodachari",
    "year": 2018,
    "language": "Telugu",
    "runtime": "2h 27m",
    "director": "Sashi Kiran Tikka",
    "genres": [
      "Action",
      "Thriller",
      "Mystery"
    ],
    "themes": [
      "espionage",
      "secret agent",
      "high stakes conspiracy",
      "framing",
      "cat-and-mouse",
      "gadgets"
    ],
    "mood": [
      "Adrenaline",
      "Tension-Filled"
    ],
    "overview": "A sincere young recruit in Trinetra, an ultra-secret Indian intelligence bureau, is framed for the assassination of his own mentors and must go rogue to expose the moles at the top.",
    "poster": "https://image.tmdb.org/t/p/w500/xmpzuTWUEiVPsRz7kKXijNISUNq.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xmpzuTWUEiVPsRz7kKXijNISUNq.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=hXb30Y4Z1v8",
    "trailerYoutubeId": "hXb30Y4Z1v8",
    "featured": false,
    "rating": 8.2,
    "voteCount": "28.4k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.3)"
  },
  {
    "id": "evaru",
    "title": "Evaru",
    "year": 2019,
    "language": "Telugu",
    "runtime": "1h 58m",
    "director": "Venkat Ramji",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "investigation",
      "murder mystery",
      "nonlinear timeline",
      "corrupt cop",
      "deception",
      "interrogation"
    ],
    "mood": [
      "Cerebral",
      "Unsettling"
    ],
    "overview": "A corrupt sub-inspector is hired by a prominent businesswoman accused of killing an officer who allegedly assaulted her. Through calculated questioning, every confession twists the truth.",
    "poster": "https://image.tmdb.org/t/p/w500/2klVhQndJRoqstg0mB4xqQ1qpeJ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2klVhQndJRoqstg0mB4xqQ1qpeJ.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=7V1sT2j-f8k",
    "trailerYoutubeId": "7V1sT2j-f8k",
    "featured": false,
    "rating": 8.1,
    "voteCount": "19.6k",
    "colorAccent": "#7C3AED",
    "marqueeGlow": "rgba(124, 58, 237, 0.3)"
  },
  {
    "id": "drushyam-telugu",
    "title": "Drushyam",
    "year": 2014,
    "language": "Telugu",
    "runtime": "2h 30m",
    "director": "Sripriya",
    "genres": [
      "Crime",
      "Drama",
      "Thriller"
    ],
    "themes": [
      "family protection",
      "cover-up",
      "alibi",
      "police investigation",
      "mind game",
      "cat-and-mouse"
    ],
    "mood": [
      "Tension-Filled",
      "Heartfelt"
    ],
    "overview": "A humble cable TV operator constructs an ironclad movie-inspired alibi to shield his family after an accidental death threatens to tear their peaceful existence apart.",
    "poster": "https://image.tmdb.org/t/p/w500/ujH3QanyIVzlTVst80Upk0Tmr2c.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/ujH3QanyIVzlTVst80Upk0Tmr2c.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=aW6s_fXpD68",
    "trailerYoutubeId": "aW6s_fXpD68",
    "featured": false,
    "rating": 8.3,
    "voteCount": "31.2k",
    "colorAccent": "#D97706",
    "marqueeGlow": "rgba(217, 119, 6, 0.3)"
  },
  {
    "id": "jersey",
    "title": "Jersey",
    "year": 2019,
    "language": "Telugu",
    "runtime": "2h 37m",
    "director": "Gowtam Tinnanuri",
    "genres": [
      "Drama",
      "Sports"
    ],
    "themes": [
      "second chance",
      "father-son bond",
      "redemption",
      "sacrifice",
      "cricket",
      "emotional triumph"
    ],
    "mood": [
      "Heartfelt",
      "Uplifting"
    ],
    "overview": "A retired 36-year-old cricketer battered by poverty and humiliation decides to re-enter the sport to fulfill his young son's modest wish for an official team jersey.",
    "poster": "https://image.tmdb.org/t/p/w500/53CsGhbXKhmzcOQntz7Qs0whQ6g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/53CsGhbXKhmzcOQntz7Qs0whQ6g.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=AjAe_Q1hn_8",
    "trailerYoutubeId": "AjAe_Q1hn_8",
    "featured": false,
    "rating": 8.5,
    "voteCount": "48.1k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.3)"
  },
  {
    "id": "rrr",
    "title": "RRR",
    "year": 2022,
    "language": "Telugu",
    "runtime": "3h 07m",
    "director": "S. S. Rajamouli",
    "genres": [
      "Action",
      "Drama"
    ],
    "themes": [
      "brotherhood",
      "colonial resistance",
      "epic rebellion",
      "mythological undertones",
      "loyalty"
    ],
    "mood": [
      "Adrenaline",
      "Uplifting"
    ],
    "overview": "A fearless warrior on a mission to rescue a captive village girl bonds with a disciplined British police officer harboring a secret revolutionary vendetta in 1920s India.",
    "poster": "https://image.tmdb.org/t/p/w500/vNVFt6dtcqnI7hqa6LFBUibuFiw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zJW8Q9KyZe042.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=GY4BgdUSpbE",
    "trailerYoutubeId": "GY4BgdUSpbE",
    "featured": true,
    "rating": 8.8,
    "voteCount": "185k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.4)"
  },
  {
    "id": "co-kancharapalem",
    "title": "C/o Kancharapalem",
    "year": 2018,
    "language": "Telugu",
    "runtime": "2h 32m",
    "director": "Venkatesh Maha",
    "genres": [
      "Drama",
      "Romance"
    ],
    "themes": [
      "slice of life",
      "anthology",
      "subtle realism",
      "unconventional love",
      "community",
      "social barriers"
    ],
    "mood": [
      "Heartfelt",
      "Melancholic"
    ],
    "overview": "Four tender, bittersweet love stories span across four generations within the vibrant and close-knit lanes of Kancharapalem village, challenging social dogmas.",
    "poster": "https://image.tmdb.org/t/p/w500/fDsN0xMM7OUJohZbCxjMB3JXu8h.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/sJPdMcYbHok3ay8dcCTo8vTRCrO.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=CffGzVqF5k4",
    "trailerYoutubeId": "CffGzVqF5k4",
    "featured": false,
    "rating": 8.6,
    "voteCount": "24.5k",
    "colorAccent": "#0D9488",
    "marqueeGlow": "rgba(13, 148, 136, 0.3)"
  },
  {
    "id": "bommarillu",
    "title": "Bommarillu",
    "year": 2006,
    "language": "Telugu",
    "runtime": "2h 50m",
    "director": "Bhaskar",
    "genres": [
      "Romance",
      "Drama",
      "Comedy"
    ],
    "themes": [
      "overprotective father",
      "youth freedom",
      "hasini bubbly romance",
      "family expectations",
      "heartfelt confrontation"
    ],
    "mood": [
      "Heartfelt",
      "Uplifting"
    ],
    "overview": "Suffocated by his affectionate but micromanaging father, a young man hides his love for a free-spirited girl, seeking a chance to discover who he truly wants to become.",
    "poster": "https://image.tmdb.org/t/p/w500/oYN5XJzV9dYGwzq4fmp41xcIaDS.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/oYN5XJzV9dYGwzq4fmp41xcIaDS.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=5q_eL9e9LpY",
    "trailerYoutubeId": "5q_eL9e9LpY",
    "featured": false,
    "rating": 8.3,
    "voteCount": "35.2k",
    "colorAccent": "#E11D48",
    "marqueeGlow": "rgba(225, 29, 72, 0.3)"
  },
  {
    "id": "anand",
    "title": "Anand",
    "year": 2004,
    "language": "Telugu",
    "runtime": "2h 45m",
    "director": "Sekhar Kammula",
    "genres": [
      "Romance",
      "Drama"
    ],
    "themes": [
      "independent woman",
      "gentle coffee cup romance",
      "guilt vs destiny",
      "warm family bonds",
      "subtle cinema"
    ],
    "mood": [
      "Heartfelt",
      "Melancholic"
    ],
    "overview": "A fiercely independent young woman who cancels her wedding due to in-law arrogance unwittingly finds love with an empathetic stranger carrying a profound secret.",
    "poster": "https://image.tmdb.org/t/p/w500/nEy1ue2wOGPfGsgVAhRzurRo6Xt.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nEy1ue2wOGPfGsgVAhRzurRo6Xt.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=FB504Bec9uU",
    "trailerYoutubeId": "FB504Bec9uU",
    "featured": false,
    "rating": 8.2,
    "voteCount": "21.4k",
    "colorAccent": "#059669",
    "marqueeGlow": "rgba(5, 150, 105, 0.3)"
  },
  {
    "id": "nuvvostanante-nenoddantana",
    "title": "Nuvvostanante Nenoddantana",
    "year": 2005,
    "language": "Telugu",
    "runtime": "2h 35m",
    "director": "Prabhu Deva",
    "genres": [
      "Romance",
      "Drama",
      "Comedy"
    ],
    "themes": [
      "farming challenge",
      "protective brother",
      "rich boy village romance",
      "evergreen songs",
      "humility test"
    ],
    "mood": [
      "Heartfelt",
      "Uplifting"
    ],
    "overview": "An affluent, carefree NRI boy falls in love with a traditional village girl and is forced by her fiercely protective brother to toil as an ordinary farmhand to prove his devotion.",
    "poster": "https://image.tmdb.org/t/p/w500/zixbDSR1gOHgcATGdMaq20LjZEL.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/zixbDSR1gOHgcATGdMaq20LjZEL.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=8sMugWsR-n0",
    "trailerYoutubeId": "8sMugWsR-n0",
    "featured": false,
    "rating": 8.1,
    "voteCount": "29.8k",
    "colorAccent": "#D97706",
    "marqueeGlow": "rgba(217, 119, 6, 0.3)"
  },
  {
    "id": "bhale-bhale-magadivoy",
    "title": "Bhale Bhale Magadivoy",
    "year": 2015,
    "language": "Telugu",
    "runtime": "2h 25m",
    "director": "Maruthi Dasari",
    "genres": [
      "Comedy",
      "Romance"
    ],
    "themes": [
      "amnesia distraction",
      "laugh-out-loud comedy",
      "in-law deception",
      "romantic coverup",
      "quirky protagonist"
    ],
    "mood": [
      "Uplifting",
      "Heartfelt"
    ],
    "overview": "A brilliant botanist cursed with chronic forgetfulness whenever he gets distracted must spin a breathless web of hilarious white lies to marry the woman he loves.",
    "poster": "https://image.tmdb.org/t/p/w500/fa2Nv68gcmgZJbKCJV5T45fwA8P.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/fa2Nv68gcmgZJbKCJV5T45fwA8P.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=UZ6LvBnzLMw",
    "trailerYoutubeId": "UZ6LvBnzLMw",
    "featured": false,
    "rating": 8,
    "voteCount": "19.3k",
    "colorAccent": "#7C3AED",
    "marqueeGlow": "rgba(124, 58, 237, 0.3)"
  },
  {
    "id": "gamyam",
    "title": "Gamyam",
    "year": 2008,
    "language": "Telugu",
    "runtime": "2h 15m",
    "director": "Radhakrishna Jagarlamudi",
    "genres": [
      "Drama",
      "Adventure"
    ],
    "themes": [
      "road trip self-discovery",
      "petty thief gaali seenu",
      "arrogant billionaire",
      "compassion transformation",
      "social disparity"
    ],
    "mood": [
      "Heartfelt",
      "Melancholic"
    ],
    "overview": "An egotistical millionaire sets off on a motorcycle trek across rural Andhra to find his estranged love, accompanied by an eccentric motorcycle thief who changes his moral compass forever.",
    "poster": "https://image.tmdb.org/t/p/w500/xOnX16iyA6bI8YL9ryeKjYl4YVK.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xOnX16iyA6bI8YL9ryeKjYl4YVK.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=a5ChoSz2l44",
    "trailerYoutubeId": "a5ChoSz2l44",
    "featured": false,
    "rating": 8.4,
    "voteCount": "22.1k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.3)"
  },
  {
    "id": "aha-naa-pellanta",
    "title": "Aha Naa Pellanta",
    "year": 1987,
    "language": "Telugu",
    "runtime": "2h 25m",
    "director": "Jandhyala",
    "genres": [
      "Comedy"
    ],
    "themes": [
      "miser father-in-law",
      "kota srinivasa rao legendary miser",
      "brahmanandam debut",
      "pure comedy classic",
      "satirical wit"
    ],
    "mood": [
      "Uplifting",
      "Heartfelt"
    ],
    "overview": "A young man hoping to marry the daughter of an unimaginably stingy miser enlists a band of eccentric tricksters to reform the tightfisted patriarch in this comedic crowning jewel.",
    "poster": "https://image.tmdb.org/t/p/w500/aKeZsdUDIhXddTrLzraNsrCHcxn.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aKeZsdUDIhXddTrLzraNsrCHcxn.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=z7TOvBDF5d8",
    "trailerYoutubeId": "z7TOvBDF5d8",
    "featured": false,
    "rating": 8.6,
    "voteCount": "18.9k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.3)"
  },
  {
    "id": "happy-days",
    "title": "Happy Days",
    "year": 2007,
    "language": "Telugu",
    "runtime": "2h 35m",
    "director": "Sekhar Kammula",
    "genres": [
      "Drama",
      "Romance",
      "Comedy"
    ],
    "themes": [
      "engineering college life",
      "nostalgia",
      "first love",
      "ragging camaraderie",
      "canteen memories",
      "heartwarming friendships"
    ],
    "mood": [
      "Heartfelt",
      "Uplifting"
    ],
    "overview": "Eight wide-eyed engineering students bond across four formative years of exams, canteen romances, heartbreaks, and shared coming-of-age dreams.",
    "poster": "https://image.tmdb.org/t/p/w500/9PTzngN3VOmxQg6vFOkAGFMSxWi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9PTzngN3VOmxQg6vFOkAGFMSxWi.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=BYy7gkao5cw",
    "trailerYoutubeId": "BYy7gkao5cw",
    "featured": false,
    "rating": 8.3,
    "voteCount": "31.0k",
    "colorAccent": "#059669",
    "marqueeGlow": "rgba(5, 150, 105, 0.3)"
  },
  {
    "id": "malliswari",
    "title": "Malliswari",
    "year": 2004,
    "language": "Telugu",
    "runtime": "2h 40m",
    "director": "K. Vijaya Bhaskar",
    "genres": [
      "Comedy",
      "Romance",
      "Action"
    ],
    "themes": [
      "royal heiress on the run",
      "unemployed bachelor",
      "trivikram punch dialogues",
      "hilarity under fire",
      "protective romance"
    ],
    "mood": [
      "Uplifting",
      "Heartfelt"
    ],
    "overview": "An everyday bank clerk unaware of his dream girl's royal lineage steps into the line of fire when ruthless assassins target her vast family inheritance.",
    "poster": "https://image.tmdb.org/t/p/w500/kY5BFcSodBPz3P2KVNLaT6DZyLW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/kY5BFcSodBPz3P2KVNLaT6DZyLW.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=1fypb_eHZUw",
    "trailerYoutubeId": "1fypb_eHZUw",
    "featured": false,
    "rating": 8.2,
    "voteCount": "27.4k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.3)"
  },
  {
    "id": "tholi-prema",
    "title": "Tholi Prema",
    "year": 1998,
    "language": "Telugu",
    "runtime": "2h 40m",
    "director": "A. Karunakaran",
    "genres": [
      "Romance",
      "Drama"
    ],
    "themes": [
      "pure first love",
      "pawan kalyan cult classic",
      "unspoken feelings",
      "graduation separation",
      "evergreen melodies"
    ],
    "mood": [
      "Heartfelt",
      "Melancholic"
    ],
    "overview": "A carefree young man loses his heart to a girl seen for a brief second on New Year's Eve, choosing selfless support over confession so her dreams can soar.",
    "poster": "https://image.tmdb.org/t/p/w500/vhBkyrUCr1sTgnOdxIVIszOpB9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vhBkyrUCr1sTgnOdxIVIszOpB9.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=FGVmFG6M3SQ",
    "trailerYoutubeId": "FGVmFG6M3SQ",
    "featured": false,
    "rating": 8.5,
    "voteCount": "38.5k",
    "colorAccent": "#E11D48",
    "marqueeGlow": "rgba(225, 29, 72, 0.3)"
  },
  {
    "id": "kantara",
    "title": "Kantara",
    "year": 2022,
    "language": "Telugu",
    "runtime": "2h 28m",
    "director": "Rishab Shetty",
    "genres": [
      "Action",
      "Adventure",
      "Drama"
    ],
    "themes": [
      "bhoota kola folklore",
      "sacred forest lands",
      "divine possession",
      "nature vs human greed",
      "kantara deity scream"
    ],
    "mood": [
      "Unsettling",
      "Adrenaline"
    ],
    "overview": "When greed leads to a conflict over sacred indigenous lands, a rebellious tribesman is possessed by the spirit of his ancestral forest deity to dispense divine justice.",
    "poster": "https://image.tmdb.org/t/p/w500/jIsKmkxMzdCZ0Ux1GVSnu8m6Na6.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jIsKmkxMzdCZ0Ux1GVSnu8m6Na6.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=8mrVmf239GU",
    "trailerYoutubeId": "8mrVmf239GU",
    "featured": true,
    "rating": 8.7,
    "voteCount": "94.2k",
    "colorAccent": "#B45309",
    "marqueeGlow": "rgba(180, 83, 9, 0.4)"
  },
  {
    "id": "kgf-chapter-2",
    "title": "K.G.F: Chapter 2",
    "year": 2022,
    "language": "Telugu",
    "runtime": "2h 48m",
    "director": "Prashanth Neel",
    "genres": [
      "Action",
      "Crime",
      "Drama"
    ],
    "themes": [
      "monolithic gold empire",
      "rocky bhai supremacy",
      "adheera brute clash",
      "prime minister decree",
      "unstoppable swagger"
    ],
    "mood": [
      "Adrenaline",
      "Tension-Filled"
    ],
    "overview": "Now ruling the Kolar Gold Fields, Rocky must defend his empire from the savage warlord Adheera and a determined Indian government out to eradicate his syndicate.",
    "poster": "https://image.tmdb.org/t/p/w500/khNVygolU0TxLIDWff5tQlAhZ23.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/khNVygolU0TxLIDWff5tQlAhZ23.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=Qah9sSIXJqk",
    "trailerYoutubeId": "Qah9sSIXJqk",
    "featured": true,
    "rating": 8.6,
    "voteCount": "135k",
    "colorAccent": "#F59E0B",
    "marqueeGlow": "rgba(245, 158, 11, 0.4)"
  },
  {
    "id": "mayabazar",
    "title": "Mayabazar",
    "year": 1957,
    "language": "Telugu",
    "runtime": "3h 04m",
    "director": "K. V. Reddy",
    "genres": [
      "Fantasy",
      "Comedy",
      "Drama"
    ],
    "themes": [
      "mahabharata lore",
      "ghatotkacha magical illusions",
      "aham maya feast",
      "sasirekha parinayam",
      "golden age magnum opus"
    ],
    "mood": [
      "Uplifting",
      "Heartfelt"
    ],
    "overview": "When the Pandavas are exiled, Ghatotkacha unleashes a series of mesmerizing magical illusions to unite Sasirekha with Abhimanyu against the schemes of Kauravas in India's greatest cinematic jewel.",
    "poster": "https://image.tmdb.org/t/p/w500/hLtcUnDZZuBNSONZbRTiS67bnyz.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hLtcUnDZZuBNSONZbRTiS67bnyz.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=i3m27aET8ag",
    "trailerYoutubeId": "i3m27aET8ag",
    "featured": true,
    "rating": 9.3,
    "voteCount": "48.2k",
    "colorAccent": "#854D0E",
    "marqueeGlow": "rgba(133, 77, 14, 0.4)"
  },
  {
    "id": "shiva",
    "title": "Shiva",
    "year": 1989,
    "language": "Telugu",
    "runtime": "2h 45m",
    "director": "Ram Gopal Varma",
    "genres": [
      "Action",
      "Crime",
      "Drama"
    ],
    "themes": [
      "cycle chain fight",
      "student campus revolution",
      "corrupt politician nexus",
      "gangster bhavani",
      "pathbreaking sound design"
    ],
    "mood": [
      "Gritty",
      "Adrenaline"
    ],
    "overview": "A quiet new college student refuses to succumb to violent goons manipulating campus politics, triggering a ruthless chain-wielding crusade against the city's mafia syndicate.",
    "poster": "https://image.tmdb.org/t/p/w500/92PjQpfV8xRZ2r5quin5cyhBvCM.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/92PjQpfV8xRZ2r5quin5cyhBvCM.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=f2s-Uq7x8K0",
    "trailerYoutubeId": "f2s-Uq7x8K0",
    "featured": false,
    "rating": 8.7,
    "voteCount": "39.5k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.35)"
  },
  {
    "id": "pokiri",
    "title": "Pokiri",
    "year": 2006,
    "language": "Telugu",
    "runtime": "2h 45m",
    "director": "Puri Jagannadh",
    "genres": [
      "Action",
      "Thriller",
      "Crime"
    ],
    "themes": [
      "undercover cop twist",
      "pandu ruthless enforcer",
      "ali bhai drug syndicate",
      "cult dialogues",
      "mahesh babu career-defining"
    ],
    "mood": [
      "Adrenaline",
      "Tension-Filled"
    ],
    "overview": "A cold-blooded contract killer infiltrates rival Hyderabad syndicates, sparking bloody gang wars while harboring a shocking classified identity that rewrites the war on crime.",
    "poster": "https://image.tmdb.org/t/p/w500/rQ8NH5f3CxRrmqZWMZNYPwLmjDS.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/rQ8NH5f3CxRrmqZWMZNYPwLmjDS.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=rdIwjSBIW4w",
    "trailerYoutubeId": "rdIwjSBIW4w",
    "featured": false,
    "rating": 8.5,
    "voteCount": "68.0k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.35)"
  },
  {
    "id": "manjummel-boys",
    "title": "Manjummel Boys",
    "year": 2024,
    "language": "Malayalam",
    "runtime": "2h 15m",
    "director": "Chidambaram",
    "genres": [
      "Adventure",
      "Drama",
      "Thriller"
    ],
    "themes": [
      "devils kitchen cave",
      "unflinching friendship",
      "real life survival",
      "kodaikanal rescue",
      "emotional brotherhood"
    ],
    "mood": [
      "Tension-Filled",
      "Heartfelt"
    ],
    "overview": "A tight-knit group of vacationing friends from Kochi embark on an unimaginable, life-risking rescue mission when one of them falls deep into the abyss of the Guna Caves.",
    "poster": "https://image.tmdb.org/t/p/w500/bswrtewwthpsh6nABiqKevU4UBI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/bswrtewwthpsh6nABiqKevU4UBI.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=-Kq2MxoJVKo",
    "trailerYoutubeId": "-Kq2MxoJVKo",
    "featured": true,
    "rating": 8.6,
    "voteCount": "62.4k",
    "colorAccent": "#0D9488",
    "marqueeGlow": "rgba(13, 148, 136, 0.4)"
  },
  {
    "id": "aavesham",
    "title": "Aavesham",
    "year": 2024,
    "language": "Malayalam",
    "runtime": "2h 38m",
    "director": "Jithu Madhavan",
    "genres": [
      "Comedy",
      "Action"
    ],
    "themes": [
      "eccentric gangster ranga",
      "bangalore college students",
      "campus ragging payback",
      "unhinged humor",
      "fahadh faasil tour-de-force"
    ],
    "mood": [
      "Adrenaline",
      "Uplifting"
    ],
    "overview": "Three engineering students in Bangalore facing brutal college bullies enlist the aid of Ranga, a delightfully eccentric and unpredictable local mobster who completely hijacks their lives.",
    "poster": "https://image.tmdb.org/t/p/w500/k5RWPaNjgRcNvGoawYaQHQwyctI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/k5RWPaNjgRcNvGoawYaQHQwyctI.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=OsMqr3556F8",
    "trailerYoutubeId": "OsMqr3556F8",
    "featured": true,
    "rating": 8.5,
    "voteCount": "54.1k",
    "colorAccent": "#F59E0B",
    "marqueeGlow": "rgba(245, 158, 11, 0.35)"
  },
  {
    "id": "anjaam-pathiraa",
    "title": "Anjaam Pathiraa",
    "year": 2020,
    "language": "Malayalam",
    "runtime": "2h 24m",
    "director": "Midhun Manuel Thomas",
    "genres": [
      "Mystery",
      "Thriller",
      "Crime"
    ],
    "themes": [
      "serial killer profiling",
      "psychological trauma",
      "police department murders",
      "investigation procedural",
      "shocking twists"
    ],
    "mood": [
      "Unsettling",
      "Tension-Filled"
    ],
    "overview": "A consulting criminologist assists the Kochi police force in hunting down a surgical serial killer who is methodically abducting and brutally slaughtering top police officers.",
    "poster": "https://image.tmdb.org/t/p/w500/38AT5UZ276dRO1dNzgvQSiYYQ7u.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nyv6bC3nkFwQHy9QI1btneSBTZu.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=1fT2b8R6yZ8",
    "trailerYoutubeId": "1fT2b8R6yZ8",
    "featured": false,
    "rating": 8.1,
    "voteCount": "26.8k",
    "colorAccent": "#4F46E5",
    "marqueeGlow": "rgba(79, 70, 229, 0.3)"
  },
  {
    "id": "iratta",
    "title": "Iratta",
    "year": 2023,
    "language": "Malayalam",
    "runtime": "2h 22m",
    "director": "Rohit M. G. Krishnan",
    "genres": [
      "Crime",
      "Drama",
      "Mystery"
    ],
    "themes": [
      "twin police officers",
      "station shooting",
      "childhood trauma",
      "family estrangement",
      "haunting climax"
    ],
    "mood": [
      "Unsettling",
      "Melancholic"
    ],
    "overview": "When a police officer is found mysteriously shot dead inside a rural police station, his estranged twin brother dives into a harrowing inquiry that uncovers deep-seated familial sins.",
    "poster": "https://image.tmdb.org/t/p/w500/4km0kB3EIZxrmWBybJzf6PtvZFn.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/4km0kB3EIZxrmWBybJzf6PtvZFn.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=cdwT6lYSWGI",
    "trailerYoutubeId": "cdwT6lYSWGI",
    "featured": false,
    "rating": 8.2,
    "voteCount": "18.5k",
    "colorAccent": "#7C3AED",
    "marqueeGlow": "rgba(124, 58, 237, 0.3)"
  },
  {
    "id": "drishyam-malayalam",
    "title": "Drishyam",
    "year": 2013,
    "language": "Malayalam",
    "runtime": "2h 40m",
    "director": "Jeethu Joseph",
    "genres": [
      "Crime",
      "Drama",
      "Thriller"
    ],
    "themes": [
      "original alibi masterpiece",
      "cinema fanatic coverup",
      "ig son disappearance",
      "police interrogation pressure",
      "perfectionist masterstroke"
    ],
    "mood": [
      "Tension-Filled",
      "Cerebral"
    ],
    "overview": "A family man of humble education utilizes his encyclopedic movie knowledge to orchestrate an unbreakable alibi when an influential police chief's missing son meets foul play in their house.",
    "poster": "https://image.tmdb.org/t/p/w500/gPBldHTnqpgsrnDnSrAlFwE6Q1t.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uqcM9eRqUyZCJCGDkLozP9TGAHn.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=A2G2V0V3I-E",
    "trailerYoutubeId": "A2G2V0V3I-E",
    "featured": true,
    "rating": 8.6,
    "voteCount": "54.0k",
    "colorAccent": "#D97706",
    "marqueeGlow": "rgba(217, 119, 6, 0.35)"
  },
  {
    "id": "memories",
    "title": "Memories",
    "year": 2013,
    "language": "Malayalam",
    "runtime": "2h 21m",
    "director": "Jeethu Joseph",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "alcoholic ex-cop",
      "grief redemption",
      "biblical scripture murders",
      "abduction mystery",
      "dark psychological chase"
    ],
    "mood": [
      "Unsettling",
      "Tension-Filled"
    ],
    "overview": "A grieving, alcoholic police officer drowning the memory of his murdered family is drawn back into service to crack an elusive serial killer who leaves cryptic religious signs on his victims.",
    "poster": "https://image.tmdb.org/t/p/w500/uyj5Yg0ricQTB9UZzd4ZDRYV9NF.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aTwrwfSbvRRqhjXKnPLWjvNrVzA.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=9qW6yC4l_eU",
    "trailerYoutubeId": "9qW6yC4l_eU",
    "featured": false,
    "rating": 8.1,
    "voteCount": "22.3k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.3)"
  },
  {
    "id": "kishkindha-kaandam",
    "title": "Kishkindha Kaandam",
    "year": 2024,
    "language": "Malayalam",
    "runtime": "2h 05m",
    "director": "Dinjith Ayyathan",
    "genres": [
      "Mystery",
      "Drama",
      "Thriller"
    ],
    "themes": [
      "missing licensed gun",
      "monkey reserve forest",
      "memory dementia secrets",
      "father son friction",
      "atmospheric dread"
    ],
    "mood": [
      "Cerebral",
      "Unsettling"
    ],
    "overview": "Strange occurrences in a monkey-inhabited forest reserve surrounding a retired ex-military officer's house escalate when a missing police firearm unravels decades of hidden family trauma.",
    "poster": "https://image.tmdb.org/t/p/w500/rniBYHDRs6e8qMkPr4D4ZE5uMhF.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/rniBYHDRs6e8qMkPr4D4ZE5uMhF.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=3k_mQGz2bS0",
    "trailerYoutubeId": "3k_mQGz2bS0",
    "featured": false,
    "rating": 8.3,
    "voteCount": "19.8k",
    "colorAccent": "#059669",
    "marqueeGlow": "rgba(5, 150, 105, 0.3)"
  },
  {
    "id": "nayattu",
    "title": "Nayattu",
    "year": 2021,
    "language": "Malayalam",
    "runtime": "2h 02m",
    "director": "Martin Prakkat",
    "genres": [
      "Thriller",
      "Crime",
      "Drama"
    ],
    "themes": [
      "cops on the run",
      "political scapegoating",
      "bystander guilt",
      "forest hideout",
      "systemic corruption"
    ],
    "mood": [
      "Gritty",
      "Tension-Filled"
    ],
    "overview": "Three civil police officers find themselves on the run from the entire state machinery after a fabricated accident turns them into expendable political pawns during high-stakes elections.",
    "poster": "https://image.tmdb.org/t/p/w500/t1BC6XuqEGAAH0AAWXko0LUle1A.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/t1BC6XuqEGAAH0AAWXko0LUle1A.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=Wv7L2R6u8uM",
    "trailerYoutubeId": "Wv7L2R6u8uM",
    "featured": false,
    "rating": 8.2,
    "voteCount": "21.6k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.3)"
  },
  {
    "id": "kumbalangi-nights",
    "title": "Kumbalangi Nights",
    "year": 2019,
    "language": "Malayalam",
    "runtime": "2h 15m",
    "director": "Madhu C. Narayanan",
    "genres": [
      "Drama",
      "Comedy",
      "Romance"
    ],
    "themes": [
      "dysfunctional brothers",
      "toxic masculinity subversion",
      "coastal backwaters",
      "chosen family healing",
      "fahadh faasil shammi"
    ],
    "mood": [
      "Heartfelt",
      "Uplifting"
    ],
    "overview": "Four estranged, fractured brothers sharing a dilapidated home on an island backwater must confront their inner demons and toxic norms when unexpected romance brings healing into their lives.",
    "poster": "https://image.tmdb.org/t/p/w500/lJ3RvIirE2C7gdBKvPRaoQ3iCo2.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/lJ3RvIirE2C7gdBKvPRaoQ3iCo2.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=tVpD6oY-0G0",
    "trailerYoutubeId": "tVpD6oY-0G0",
    "featured": false,
    "rating": 8.6,
    "voteCount": "34.2k",
    "colorAccent": "#0D9488",
    "marqueeGlow": "rgba(13, 148, 136, 0.3)"
  },
  {
    "id": "leo",
    "title": "Leo",
    "year": 2023,
    "language": "Tamil",
    "runtime": "2h 44m",
    "director": "Lokesh Kanagaraj",
    "genres": [
      "Action",
      "Crime",
      "Thriller"
    ],
    "themes": [
      "hidden past",
      "cafe owner alter-ego",
      "cartel family feud",
      "lcu cinematic universe",
      "bloody hyena clash",
      "relentless violence"
    ],
    "mood": [
      "Adrenaline",
      "Tension-Filled"
    ],
    "overview": "A peaceful cafe owner in Himachal Pradesh is thrust into brutal gang warfare when ruthless drug cartel barons mistake him for Leo Das, their estranged and lethal kin.",
    "poster": "https://image.tmdb.org/t/p/w500/gSOVog7ydsaF1YpgAqBqnKYFGY.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gSOVog7ydsaF1YpgAqBqnKYFGY.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=G_AEL-Xo5l8",
    "trailerYoutubeId": "G_AEL-Xo5l8",
    "featured": true,
    "rating": 8.2,
    "voteCount": "82.5k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.4)"
  },
  {
    "id": "jailer",
    "title": "Jailer",
    "year": 2023,
    "language": "Tamil",
    "runtime": "2h 48m",
    "director": "Nelson Dilipkumar",
    "genres": [
      "Action",
      "Crime",
      "Comedy"
    ],
    "themes": [
      "retired prison warden",
      "tiger muthuvel pandian",
      "idol smuggling syndicate",
      "father son betrayal",
      "vintage mass elevation"
    ],
    "mood": [
      "Adrenaline",
      "Gritty"
    ],
    "overview": "A seemingly gentle retired jailer steps out of quiet domestic life to ruthlessly dismantle an international antique-smuggling cartel after his police officer son goes missing.",
    "poster": "https://image.tmdb.org/t/p/w500/pTmMxAHqX4vsIDE6HPPxOR0Q6TN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/pTmMxAHqX4vsIDE6HPPxOR0Q6TN.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=xenOE1Tma0A",
    "trailerYoutubeId": "xenOE1Tma0A",
    "featured": true,
    "rating": 8.1,
    "voteCount": "86.0k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.4)"
  },
  {
    "id": "vikram",
    "title": "Vikram",
    "year": 2022,
    "language": "Tamil",
    "runtime": "2h 55m",
    "director": "Lokesh Kanagaraj",
    "genres": [
      "Action",
      "Thriller",
      "Crime"
    ],
    "themes": [
      "black ops commander",
      "drug cartel syndicate",
      "sandhanam vs amar",
      "lcu cinematic universe",
      "rolex cameo showdown"
    ],
    "mood": [
      "Adrenaline",
      "Gritty"
    ],
    "overview": "A black-ops commander emerges from self-imposed ghost exile to dismantle an omnipotent narcotics empire, crossing paths with a relentless undercover investigator.",
    "poster": "https://image.tmdb.org/t/p/w500/774UV1aCURb4s4JfEFg3IEMu5Zj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/dkIX4dSMuVqjfrPGunBJUR7K3LQ.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=OKBMCLzuvtw",
    "trailerYoutubeId": "OKBMCLzuvtw",
    "featured": true,
    "rating": 8.7,
    "voteCount": "115k",
    "colorAccent": "#B91C1C",
    "marqueeGlow": "rgba(185, 28, 28, 0.4)"
  },
  {
    "id": "ratsasan",
    "title": "Ratsasan",
    "year": 2018,
    "language": "Tamil",
    "runtime": "2h 50m",
    "director": "Ram Kumar",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "aspiring filmmaker turned cop",
      "psycho serial killer",
      "schoolgirl abductions",
      "unsettling prosthetic clues",
      "relentless investigation"
    ],
    "mood": [
      "Unsettling",
      "Tension-Filled"
    ],
    "overview": "An aspiring film director forced to join the police force uses his meticulously researched script on psychotic killers to hunt an elusive predator terrorizing high-school girls.",
    "poster": "https://image.tmdb.org/t/p/w500/mruUFlrVKiL994y3vvQBT8R2Vnf.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/mruUFlrVKiL994y3vvQBT8R2Vnf.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=gs6gB2n9N80",
    "trailerYoutubeId": "gs6gB2n9N80",
    "featured": true,
    "rating": 8.4,
    "voteCount": "44.1k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.35)"
  },
  {
    "id": "vikram-vedha",
    "title": "Vikram Vedha",
    "year": 2017,
    "language": "Tamil",
    "runtime": "2h 27m",
    "director": "Pushkar-Gayathri",
    "genres": [
      "Crime",
      "Action",
      "Thriller"
    ],
    "themes": [
      "morality parables",
      "vikramaditya and betal folklore",
      "corrupt encounter cops",
      "gangster riddles",
      "gray philosophical duel"
    ],
    "mood": [
      "Cerebral",
      "Adrenaline"
    ],
    "overview": "A righteous encounter cop's black-and-white world shatters when a notorious gangster surrenders voluntarily and narrates three parables challenging his understanding of good and evil.",
    "poster": "https://image.tmdb.org/t/p/w500/se12m3uffluDlkTTZncOzsWKIkg.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/se12m3uffluDlkTTZncOzsWKIkg.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=1sNr_Vb4jB4",
    "trailerYoutubeId": "1sNr_Vb4jB4",
    "featured": false,
    "rating": 8.3,
    "voteCount": "38.9k",
    "colorAccent": "#4F46E5",
    "marqueeGlow": "rgba(79, 70, 229, 0.3)"
  },
  {
    "id": "kaithi",
    "title": "Kaithi",
    "year": 2019,
    "language": "Tamil",
    "runtime": "2h 25m",
    "director": "Lokesh Kanagaraj",
    "genres": [
      "Action",
      "Thriller",
      "Crime"
    ],
    "themes": [
      "one single night survival",
      "poisoned cops lorry run",
      "lcu origin film",
      "father yearning for daughter",
      "gatling gun defense"
    ],
    "mood": [
      "Adrenaline",
      "Tension-Filled"
    ],
    "overview": "A newly released prisoner on his way to see his young daughter for the first time is roped in to drive a truck of unconscious, poisoned police officers through hordes of cartel mercenaries.",
    "poster": "https://image.tmdb.org/t/p/w500/mxvOvom5zKRp4WPURKrhjoatt4P.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/mxvOvom5zKRp4WPURKrhjoatt4P.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=gcrP7i_B7vY",
    "trailerYoutubeId": "gcrP7i_B7vY",
    "featured": false,
    "rating": 8.5,
    "voteCount": "42.0k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.3)"
  },
  {
    "id": "super-deluxe",
    "title": "Super Deluxe",
    "year": 2019,
    "language": "Tamil",
    "runtime": "2h 56m",
    "director": "Thiagarajan Kumararaja",
    "genres": [
      "Drama",
      "Crime",
      "Comedy"
    ],
    "themes": [
      "hyperlink narrative",
      "transgender mother homecoming",
      "porn video moral panic",
      "corrupt cop black comedy",
      "cosmic existentialism"
    ],
    "mood": [
      "Cerebral",
      "Unsettling"
    ],
    "overview": "An interconnected anthology tracks four bizarrely intersecting stories involving a trans mother, an unfaithful wife hiding a corpse, four teenage boys, and an alien encounter.",
    "poster": "https://image.tmdb.org/t/p/w500/rTsYDdFWyw87CTk4YgJO6nYmVcJ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/rTsYDdFWyw87CTk4YgJO6nYmVcJ.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=DWwvAmVbuEI",
    "trailerYoutubeId": "DWwvAmVbuEI",
    "featured": false,
    "rating": 8.3,
    "voteCount": "28.5k",
    "colorAccent": "#7C3AED",
    "marqueeGlow": "rgba(124, 58, 237, 0.3)"
  },
  {
    "id": "jai-bhim",
    "title": "Jai Bhim",
    "year": 2021,
    "language": "Tamil",
    "runtime": "2h 44m",
    "director": "T. J. Gnanavel",
    "genres": [
      "Drama",
      "Crime"
    ],
    "themes": [
      "courtroom combat",
      "irular tribal rights",
      "police brutality habeas corpus",
      "righteous legal crusade",
      "institutional injustice"
    ],
    "mood": [
      "Heartfelt",
      "Gritty"
    ],
    "overview": "When an innocent tribal man is framed and killed in custody, a fearless advocate files a habeas corpus plea and wages war against the state apparatus to secure justice for the widow.",
    "poster": "https://image.tmdb.org/t/p/w500/7LEI8ulZzO5gy9Ww2NVCrKmHeDZ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7LEI8ulZzO5gy9Ww2NVCrKmHeDZ.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=Gc6dEDnL8JA",
    "trailerYoutubeId": "Gc6dEDnL8JA",
    "featured": false,
    "rating": 8.8,
    "voteCount": "58.0k",
    "colorAccent": "#059669",
    "marqueeGlow": "rgba(5, 150, 105, 0.35)"
  },
  {
    "id": "thani-oruvan",
    "title": "Thani Oruvan",
    "year": 2015,
    "language": "Tamil",
    "runtime": "2h 40m",
    "director": "Mohan Raja",
    "genres": [
      "Action",
      "Thriller",
      "Crime"
    ],
    "themes": [
      "intellectual cat and mouse",
      "pharmaceutical mafia",
      "suave mastermind siddharth abhimanyu",
      "honest ips officer",
      "high-stakes strategy"
    ],
    "mood": [
      "Cerebral",
      "Tension-Filled"
    ],
    "overview": "A dedicated police officer obsessively tracks an untouchable, ultra-sophisticated pharmaceutical mastermind who rules state policy from behind legitimate corporate shadows.",
    "poster": "https://image.tmdb.org/t/p/w500/90ZpZw1qZlt0RUVByJATFVUEeEm.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/90ZpZw1qZlt0RUVByJATFVUEeEm.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=r5Lih8rKd6k",
    "trailerYoutubeId": "r5Lih8rKd6k",
    "featured": false,
    "rating": 8.4,
    "voteCount": "33.7k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.3)"
  },
  {
    "id": "nayakan",
    "title": "Nayakan",
    "year": 1987,
    "language": "Tamil",
    "runtime": "2h 53m",
    "director": "Mani Ratnam",
    "genres": [
      "Crime",
      "Drama"
    ],
    "themes": [
      "dharavi slum savior",
      "velu nayakar moral ambiguity",
      "godfather saga",
      "police confrontation",
      "kamal haasan national award masterwork"
    ],
    "mood": [
      "Gritty",
      "Melancholic"
    ],
    "overview": "An orphaned boy fleeing police cruelty grows into a feared and beloved underworld patriarch in Bombay's slums, navigating the tragic price his family must pay for his vigilante justice.",
    "poster": "https://image.tmdb.org/t/p/w500/hnCKKPG5VkUiGQV0DTniyMTEZsT.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hnCKKPG5VkUiGQV0DTniyMTEZsT.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=-iovDnkgGFI",
    "trailerYoutubeId": "-iovDnkgGFI",
    "featured": true,
    "rating": 9.1,
    "voteCount": "75.0k",
    "colorAccent": "#854D0E",
    "marqueeGlow": "rgba(133, 77, 14, 0.4)"
  },
  {
    "id": "12th-fail",
    "title": "12th Fail",
    "year": 2023,
    "language": "Hindi",
    "runtime": "2h 27m",
    "director": "Vidhu Vinod Chopra",
    "genres": [
      "Drama"
    ],
    "themes": [
      "upsc civil services",
      "poverty triumph",
      "restart philosophy",
      "humble flour mill struggles",
      "unwavering integrity",
      "deep emotional inspiration"
    ],
    "mood": [
      "Uplifting",
      "Heartfelt"
    ],
    "overview": "Based on the remarkable true journey of Manoj Kumar Sharma, an impoverished Chambal village boy who overcomes crushing odds to pass India's toughest civil services exam.",
    "poster": "https://image.tmdb.org/t/p/w500/eebUPRI4Z5e1Z7Hev4JZAwMIFkX.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eebUPRI4Z5e1Z7Hev4JZAwMIFkX.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=KjbtuqENvVE",
    "trailerYoutubeId": "KjbtuqENvVE",
    "featured": true,
    "rating": 8.9,
    "voteCount": "98.5k",
    "colorAccent": "#059669",
    "marqueeGlow": "rgba(5, 150, 105, 0.4)"
  },
  {
    "id": "andhadhun",
    "title": "Andhadhun",
    "year": 2018,
    "language": "Hindi",
    "runtime": "2h 19m",
    "director": "Sriram Raghavan",
    "genres": [
      "Thriller",
      "Comedy",
      "Crime"
    ],
    "themes": [
      "fake blindness",
      "unintended murder witness",
      "organ harvesting clinic",
      "black comedy",
      "rabbit twist ending"
    ],
    "mood": [
      "Cerebral",
      "Tension-Filled"
    ],
    "overview": "A pianist faking visual impairment unwittingly walks into the private apartment of an ex-film star just moments after his murder, tumbling into a surreal spiral of deceit.",
    "poster": "https://image.tmdb.org/t/p/w500/dy3K6hNvwE05siGgiLJcEiwgpdO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/dy3K6hNvwE05siGgiLJcEiwgpdO.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=2iVYI99VGaw",
    "trailerYoutubeId": "2iVYI99VGaw",
    "featured": true,
    "rating": 8.2,
    "voteCount": "54.8k",
    "colorAccent": "#D97706",
    "marqueeGlow": "rgba(217, 119, 6, 0.35)"
  },
  {
    "id": "kahaani",
    "title": "Kahaani",
    "year": 2012,
    "language": "Hindi",
    "runtime": "2h 02m",
    "director": "Sujoy Ghosh",
    "genres": [
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "pregnant woman search",
      "kolkata durga puja festival",
      "poison gas metro terror",
      "bob biswas contract assassin",
      "epic climactic revelation"
    ],
    "mood": [
      "Cerebral",
      "Tension-Filled"
    ],
    "overview": "A pregnant woman arrives in Kolkata amidst the festive fervor of Durga Puja looking for her missing husband, only to find that every official record of his life has vanished.",
    "poster": "https://image.tmdb.org/t/p/w500/eJpl0LdFTSA3wcPYtUUgbsBxPbe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eJpl0LdFTSA3wcPYtUUgbsBxPbe.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=CUj73MLqZoQ",
    "trailerYoutubeId": "CUj73MLqZoQ",
    "featured": false,
    "rating": 8.1,
    "voteCount": "41.0k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.3)"
  },
  {
    "id": "talaash",
    "title": "Talaash: The Answer Lies Within",
    "year": 2012,
    "language": "Hindi",
    "runtime": "2h 20m",
    "director": "Reema Kagti",
    "genres": [
      "Crime",
      "Drama",
      "Mystery"
    ],
    "themes": [
      "grieving police inspector",
      "car drowning accident",
      "red light district clues",
      "supernatural apparition",
      "emotional reconciliation"
    ],
    "mood": [
      "Cerebral",
      "Melancholic"
    ],
    "overview": "A haunted police inspector investigating the mysterious drowning death of a film star traverses Mumbai's nightlife alleys, guided by an enigmatic sex worker.",
    "poster": "https://image.tmdb.org/t/p/w500/oCxyN7HmJ7zWp8jtJeMRHABnutF.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/oCxyN7HmJ7zWp8jtJeMRHABnutF.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=kF_sJ_FpYfM",
    "trailerYoutubeId": "kF_sJ_FpYfM",
    "featured": false,
    "rating": 7.3,
    "voteCount": "22.5k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.3)"
  },
  {
    "id": "badla",
    "title": "Badla",
    "year": 2019,
    "language": "Hindi",
    "runtime": "1h 58m",
    "director": "Sujoy Ghosh",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "locked-room murder interrogation",
      "undefeated defense attorney",
      "affair coverup",
      "layers of perjury",
      "calculating mother"
    ],
    "mood": [
      "Cerebral",
      "Tension-Filled"
    ],
    "overview": "A successful entrepreneur finds herself locked in a hotel room with her deceased lover and no sign of an intruder. Over three tense hours, she must convince a legendary lawyer of her innocence.",
    "poster": "https://image.tmdb.org/t/p/w500/eKpzbERuhogYTwI3PwfVsAHXnuO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eKpzbERuhogYTwI3PwfVsAHXnuO.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=mSlgu8AQAd4",
    "trailerYoutubeId": "mSlgu8AQAd4",
    "featured": false,
    "rating": 7.8,
    "voteCount": "25.2k",
    "colorAccent": "#4F46E5",
    "marqueeGlow": "rgba(79, 70, 229, 0.3)"
  },
  {
    "id": "gangs-of-wasseypur",
    "title": "Gangs of Wasseypur",
    "year": 2012,
    "language": "Hindi",
    "runtime": "5h 21m",
    "director": "Anurag Kashyap",
    "genres": [
      "Action",
      "Crime",
      "Drama"
    ],
    "themes": [
      "generational blood feud",
      "coal mafia syndicate",
      "sardar khan vengeance",
      "anurag kashyap opus",
      "gritty rustic humor"
    ],
    "mood": [
      "Gritty",
      "Adrenaline"
    ],
    "overview": "Spanning six decades of ruthless blood feuds and coal mafia wars, three generations of a Dhanbad crime family clash with a corrupt political dynasty.",
    "poster": "https://image.tmdb.org/t/p/w500/gBrRqu5YSumZUgDaL8OIv9Ryvue.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gBrRqu5YSumZUgDaL8OIv9Ryvue.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=j-ketwW_A4A",
    "trailerYoutubeId": "j-ketwW_A4A",
    "featured": false,
    "rating": 8.2,
    "voteCount": "49.0k",
    "colorAccent": "#B91C1C",
    "marqueeGlow": "rgba(185, 28, 28, 0.35)"
  },
  {
    "id": "article-15",
    "title": "Article 15",
    "year": 2019,
    "language": "Hindi",
    "runtime": "2h 10m",
    "director": "Anubhav Sinha",
    "genres": [
      "Crime",
      "Drama",
      "Mystery"
    ],
    "themes": [
      "caste discrimination",
      "rural up murder investigation",
      "constitutional equality",
      "entrenched institutional complicity",
      "swamp search"
    ],
    "mood": [
      "Gritty",
      "Cerebral"
    ],
    "overview": "An upright, foreign-educated IPS officer posted to rural Uttar Pradesh confronts systemic caste violence and deep administrative apathy while investigating the lynching of Dalit girls.",
    "poster": "https://image.tmdb.org/t/p/w500/egknEWNt2B0slG2OC0gSpLZdVHj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/egknEWNt2B0slG2OC0gSpLZdVHj.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=HKOJY0cU6gk",
    "trailerYoutubeId": "HKOJY0cU6gk",
    "featured": false,
    "rating": 8.1,
    "voteCount": "32.0k",
    "colorAccent": "#0D9488",
    "marqueeGlow": "rgba(13, 148, 136, 0.3)"
  },
  {
    "id": "3-idiots",
    "title": "3 Idiots",
    "year": 2009,
    "language": "Hindi",
    "runtime": "2h 50m",
    "director": "Rajkumar Hirani",
    "genres": [
      "Comedy",
      "Drama"
    ],
    "themes": [
      "engineering college pressures",
      "chase excellence not success",
      "rancho nonconformist",
      "all is well",
      "heartwarming friend search"
    ],
    "mood": [
      "Uplifting",
      "Heartfelt"
    ],
    "overview": "Two longtime friends embark on a scenic quest across India to track down their brilliant, eccentric college buddy who inspired them to think outside the academic rat race before vanishing.",
    "poster": "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/66A9MqXOyVFCssoloscw79z8Tew.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=22zjP29xZGM",
    "trailerYoutubeId": "22zjP29xZGM",
    "featured": true,
    "rating": 9,
    "voteCount": "245k",
    "colorAccent": "#F59E0B",
    "marqueeGlow": "rgba(245, 158, 11, 0.4)"
  },
  {
    "id": "sholay",
    "title": "Sholay",
    "year": 1975,
    "language": "Hindi",
    "runtime": "3h 24m",
    "director": "Ramesh Sippy",
    "genres": [
      "Action",
      "Adventure",
      "Drama"
    ],
    "themes": [
      "curry western",
      "jai veeru brotherhood",
      "ruthless dacoit gabbar singh",
      "thakur armless retribution",
      "legendary dialogues"
    ],
    "mood": [
      "Adrenaline",
      "Heartfelt"
    ],
    "overview": "A former police officer whose family was butchered by the notorious bandit Gabbar Singh recruits two charismatic petty convicts to capture the tyrant alive in this immortal Indian masterpiece.",
    "poster": "https://image.tmdb.org/t/p/w500/ya9bwgqA4eNl5bQ9QqS0jcmRoBS.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/ya9bwgqA4eNl5bQ9QqS0jcmRoBS.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=RDY97iu1_q8",
    "trailerYoutubeId": "RDY97iu1_q8",
    "featured": true,
    "rating": 9.2,
    "voteCount": "120k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.4)"
  },
  {
    "id": "ddlj",
    "title": "Dilwale Dulhania Le Jayenge",
    "year": 1995,
    "language": "Hindi",
    "runtime": "3h 09m",
    "director": "Aditya Chopra",
    "genres": [
      "Romance",
      "Drama"
    ],
    "themes": [
      "euro train romance",
      "punjab mustard fields",
      "winning strict father consent",
      "timeless raj and simran",
      "longest-running film"
    ],
    "mood": [
      "Heartfelt",
      "Uplifting"
    ],
    "overview": "Two young non-resident Indians fall in love during a month-long European train trip, prompting the young man to travel to Punjab to win over her traditional father without eloping.",
    "poster": "https://image.tmdb.org/t/p/w500/lfRkUr7DYdHldAqi3PwdQGBRBPM.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/lfRkUr7DYdHldAqi3PwdQGBRBPM.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=oIZ4U21DRlM",
    "trailerYoutubeId": "oIZ4U21DRlM",
    "featured": false,
    "rating": 8.8,
    "voteCount": "155k",
    "colorAccent": "#E11D48",
    "marqueeGlow": "rgba(225, 29, 72, 0.35)"
  },
  {
    "id": "oppenheimer",
    "title": "Oppenheimer",
    "year": 2023,
    "language": "English",
    "runtime": "3h 00m",
    "director": "Christopher Nolan",
    "genres": [
      "Drama"
    ],
    "themes": [
      "trinity test detonation",
      "atomic weapon development",
      "moral anguish",
      "mccarthy red scare hearings",
      "quantum physics",
      "destroyer of worlds"
    ],
    "mood": [
      "Cerebral",
      "Tension-Filled"
    ],
    "overview": "The riveting story of American theoretical physicist J. Robert Oppenheimer, whose leadership of the Los Alamos laboratory ushered in the nuclear age and changed global destiny forever.",
    "poster": "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=hlZO437mwXQ",
    "trailerYoutubeId": "hlZO437mwXQ",
    "featured": true,
    "rating": 8.9,
    "voteCount": "235k",
    "colorAccent": "#F59E0B",
    "marqueeGlow": "rgba(245, 158, 11, 0.4)"
  },
  {
    "id": "dune-part-two",
    "title": "Dune: Part Two",
    "year": 2024,
    "language": "English",
    "runtime": "2h 46m",
    "director": "Denis Villeneuve",
    "genres": [
      "Sci-Fi",
      "Adventure",
      "Action"
    ],
    "themes": [
      "fremen desert holy war",
      "sandworm riding",
      "messianic muad'dib prophecy",
      "spice harvesters",
      "feyd-rautha gladiator duel",
      "imperium showdown"
    ],
    "mood": [
      "Cerebral",
      "Adrenaline"
    ],
    "overview": "Paul Atreides unites with Chani and the Fremen to wage holy vengeance against the conspirators who destroyed his noble house, racing to prevent a cataclysmic universal war only he can foresee.",
    "poster": "https://image.tmdb.org/t/p/w500/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=Way9Dexny3w",
    "trailerYoutubeId": "Way9Dexny3w",
    "featured": true,
    "rating": 8.8,
    "voteCount": "210k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.4)"
  },
  {
    "id": "spider-man-across-spider-verse",
    "title": "Spider-Man: Across the Spider-Verse",
    "year": 2023,
    "language": "English",
    "runtime": "2h 20m",
    "director": "Joaquim Dos Santos, Kemp Powers",
    "genres": [
      "Action",
      "Adventure",
      "Sci-Fi"
    ],
    "themes": [
      "multiverse spider-society",
      "canon event disruption",
      "miles morales destiny",
      "gwen stacy world",
      "visual animation tour-de-force"
    ],
    "mood": [
      "Adrenaline",
      "Cerebral"
    ],
    "overview": "Miles Morales is catapulted across the Multiverse, where he encounters a coalition of Spider-Heroes charged with protecting its existence, clashing over what it means to be a hero.",
    "poster": "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=cqGjhVJWtEg",
    "trailerYoutubeId": "cqGjhVJWtEg",
    "featured": true,
    "rating": 8.8,
    "voteCount": "172k",
    "colorAccent": "#E11D48",
    "marqueeGlow": "rgba(225, 29, 72, 0.4)"
  },
  {
    "id": "the-godfather",
    "title": "The Godfather",
    "year": 1972,
    "language": "English",
    "runtime": "2h 55m",
    "director": "Francis Ford Coppola",
    "genres": [
      "Crime",
      "Drama"
    ],
    "themes": [
      "corleone crime dynasty",
      "an offer he cannot refuse",
      "baptism succession montage",
      "family loyalty vs corruption",
      "marlon brando icon"
    ],
    "mood": [
      "Gritty",
      "Cerebral"
    ],
    "overview": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son in cinema's most revered masterwork of power and corruption.",
    "poster": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=Ew9ngL1GZvs",
    "trailerYoutubeId": "Ew9ngL1GZvs",
    "featured": true,
    "rating": 9.4,
    "voteCount": "320k",
    "colorAccent": "#854D0E",
    "marqueeGlow": "rgba(133, 77, 14, 0.45)"
  },
  {
    "id": "inception",
    "title": "Inception",
    "year": 2010,
    "language": "English",
    "runtime": "2h 28m",
    "director": "Christopher Nolan",
    "genres": [
      "Action",
      "Sci-Fi",
      "Adventure"
    ],
    "themes": [
      "dream infiltration",
      "spinning totem",
      "subconscious architecture",
      "limbo state",
      "corporate espionage",
      "guilt projection"
    ],
    "mood": [
      "Cerebral",
      "Tension-Filled"
    ],
    "overview": "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO to earn his life back.",
    "poster": "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=YoHD9XEInc0",
    "trailerYoutubeId": "YoHD9XEInc0",
    "featured": true,
    "rating": 8.8,
    "voteCount": "258k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.4)"
  },
  {
    "id": "interstellar",
    "title": "Interstellar",
    "year": 2014,
    "language": "English",
    "runtime": "2h 49m",
    "director": "Christopher Nolan",
    "genres": [
      "Adventure",
      "Drama",
      "Sci-Fi"
    ],
    "themes": [
      "wormhole interstellar travel",
      "time dilation gargantua",
      "tesseract fifth dimension",
      "father-daughter love transcends time",
      "earth blight extinction"
    ],
    "mood": [
      "Cerebral",
      "Melancholic"
    ],
    "overview": "When Earth faces catastrophic agricultural blight, a team of explorers travels through a newly discovered wormhole near Saturn in a desperate gamble to secure humanity's survival.",
    "poster": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    "trailerYoutubeId": "zSWdZVtXT7E",
    "featured": true,
    "rating": 8.7,
    "voteCount": "215k",
    "colorAccent": "#4F46E5",
    "marqueeGlow": "rgba(79, 70, 229, 0.4)"
  },
  {
    "id": "the-dark-knight",
    "title": "The Dark Knight",
    "year": 2008,
    "language": "English",
    "runtime": "2h 32m",
    "director": "Christopher Nolan",
    "genres": [
      "Action",
      "Crime",
      "Drama"
    ],
    "themes": [
      "joker agent of chaos",
      "harvey dent two-face tragedy",
      "gotham ethical dilemma",
      "ferry boat game theory",
      "watchful protector"
    ],
    "mood": [
      "Adrenaline",
      "Gritty"
    ],
    "overview": "When the menacing anarchist known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.",
    "poster": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    "trailerYoutubeId": "EXeTwQWrcwY",
    "featured": true,
    "rating": 9,
    "voteCount": "290k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.4)"
  },
  {
    "id": "zodiac",
    "title": "Zodiac",
    "year": 2007,
    "language": "English",
    "runtime": "2h 37m",
    "director": "David Fincher",
    "genres": [
      "Crime",
      "Drama",
      "Mystery"
    ],
    "themes": [
      "unsolved serial killer cryptograms",
      "obsessive newspaper cartoonist",
      "forensic procedural",
      "70s bay area dread",
      "basement chilling encounter"
    ],
    "mood": [
      "Cerebral",
      "Unsettling"
    ],
    "overview": "Between 1968 and 1983, a San Francisco cartoonist becomes consumed with decoding the cryptic cipher letters sent by the self-proclaimed Zodiac killer terrorizing the Bay Area.",
    "poster": "https://image.tmdb.org/t/p/w500/6YmeO4pB7XTh8P8F960O1uA14JO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/6YmeO4pB7XTh8P8F960O1uA14JO.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=yNncHPl1UXg",
    "trailerYoutubeId": "yNncHPl1UXg",
    "featured": false,
    "rating": 7.7,
    "voteCount": "68.2k",
    "colorAccent": "#0D9488",
    "marqueeGlow": "rgba(13, 148, 136, 0.3)"
  },
  {
    "id": "knives-out",
    "title": "Knives Out",
    "year": 2019,
    "language": "English",
    "runtime": "2h 10m",
    "director": "Rian Johnson",
    "genres": [
      "Comedy",
      "Crime",
      "Mystery"
    ],
    "themes": [
      "whodunnit cozy mystery",
      "eccentric detective benoit blanc",
      "wealthy greedy family",
      "mansion foul play",
      "clever vomit tell"
    ],
    "mood": [
      "Cerebral",
      "Uplifting"
    ],
    "overview": "A master detective investigates the death of the patriarch of an eccentric, combative family who committed apparent suicide following his 85th birthday celebration.",
    "poster": "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=qGqiHJTsRfs",
    "trailerYoutubeId": "qGqiHJTsRfs",
    "featured": false,
    "rating": 7.9,
    "voteCount": "74.0k",
    "colorAccent": "#EA580C",
    "marqueeGlow": "rgba(234, 88, 12, 0.3)"
  },
  {
    "id": "se7en",
    "title": "Se7en",
    "year": 1995,
    "language": "English",
    "runtime": "2h 07m",
    "director": "David Fincher",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "seven deadly sins",
      "john doe sermon murders",
      "rainy decaying metropolis",
      "what's in the box climax",
      "veteran vs rookie detective"
    ],
    "mood": [
      "Unsettling",
      "Gritty"
    ],
    "overview": "Two homicide detectives, a seasoned veteran and his fiery young partner, hunt a calculating serial killer whose gruesome crimes replicate the seven deadly sins.",
    "poster": "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/6yoghtyTpznpBik8EngEmJskVUO.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=znmZoVkCjpI",
    "trailerYoutubeId": "znmZoVkCjpI",
    "featured": false,
    "rating": 8.6,
    "voteCount": "148k",
    "colorAccent": "#7C3AED",
    "marqueeGlow": "rgba(124, 58, 237, 0.3)"
  },
  {
    "id": "prisoners",
    "title": "Prisoners",
    "year": 2013,
    "language": "English",
    "runtime": "2h 33m",
    "director": "Denis Villeneuve",
    "genres": [
      "Drama",
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "missing daughters abduction",
      "vigilante interrogation basement",
      "detective loki maze clues",
      "religious fanaticism",
      "bleak morality boundary"
    ],
    "mood": [
      "Unsettling",
      "Tension-Filled"
    ],
    "overview": "When two young girls go missing on Thanksgiving, a desperate father takes the law into his own hands as a determined detective uncovers a twisted maze of abduction.",
    "poster": "https://image.tmdb.org/t/p/w500/y8m88Q8dBReNqTQ17HXfhU4TRkI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/y8m88Q8dBReNqTQ17HXfhU4TRkI.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=bpXfcTdlW2M",
    "trailerYoutubeId": "bpXfcTdlW2M",
    "featured": false,
    "rating": 8.1,
    "voteCount": "92.0k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.3)"
  },
  {
    "id": "memento",
    "title": "Memento",
    "year": 2000,
    "language": "English",
    "runtime": "1h 53m",
    "director": "Christopher Nolan",
    "genres": [
      "Mystery",
      "Thriller"
    ],
    "themes": [
      "short-term anterograde amnesia",
      "reverse chronological timeline",
      "polaroid photo notes",
      "tattoos of facts",
      "self-deception twist"
    ],
    "mood": [
      "Cerebral",
      "Unsettling"
    ],
    "overview": "A man with short-term memory loss attempts to track down his wife's murderer, using a system of Polaroid photographs and body tattoos to track information he cannot remember.",
    "poster": "https://image.tmdb.org/t/p/w500/nzlv62aC0octS5AklAiWpXLX9Z0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nzlv62aC0octS5AklAiWpXLX9Z0.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=0vS0E9bBSL0",
    "trailerYoutubeId": "0vS0E9bBSL0",
    "featured": false,
    "rating": 8.4,
    "voteCount": "112k",
    "colorAccent": "#4F46E5",
    "marqueeGlow": "rgba(79, 70, 229, 0.3)"
  },
  {
    "id": "fight-club",
    "title": "Fight Club",
    "year": 1999,
    "language": "English",
    "runtime": "2h 19m",
    "director": "David Fincher",
    "genres": [
      "Drama"
    ],
    "themes": [
      "consumerism disillusionment",
      "tyler durden alter-ego",
      "underground fight club",
      "project mayhem anarchy",
      "psychological delusion"
    ],
    "mood": [
      "Unsettling",
      "Adrenaline"
    ],
    "overview": "An insomniac office worker looking for a way to change his life crosses paths with a devil-may-care soap maker and forms an underground fight club that evolves into something much more.",
    "poster": "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=qtRKdV9zFKs",
    "trailerYoutubeId": "qtRKdV9zFKs",
    "featured": false,
    "rating": 8.8,
    "voteCount": "185k",
    "colorAccent": "#DC2626",
    "marqueeGlow": "rgba(220, 38, 38, 0.35)"
  },
  {
    "id": "the-matrix",
    "title": "The Matrix",
    "year": 1999,
    "language": "English",
    "runtime": "2h 16m",
    "director": "Lana Wachowski, Lilly Wachowski",
    "genres": [
      "Action",
      "Sci-Fi"
    ],
    "themes": [
      "simulated reality illusion",
      "red pill vs blue pill",
      "cyberpunk chosen one",
      "bullet time gun battles",
      "ai machine overlords"
    ],
    "mood": [
      "Cerebral",
      "Adrenaline"
    ],
    "overview": "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth: his reality is an elaborate deception created by malevolent artificial intelligence.",
    "poster": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=vKQi3bBA1y8",
    "trailerYoutubeId": "vKQi3bBA1y8",
    "featured": true,
    "rating": 8.7,
    "voteCount": "210k",
    "colorAccent": "#059669",
    "marqueeGlow": "rgba(5, 150, 105, 0.35)"
  },
  {
    "id": "the-shawshank-redemption",
    "title": "The Shawshank Redemption",
    "year": 1994,
    "language": "English",
    "runtime": "2h 22m",
    "director": "Frank Darabont",
    "genres": [
      "Drama",
      "Crime"
    ],
    "themes": [
      "wrongful imprisonment",
      "geology rock hammer tunnel",
      "pacific ocean zihuatanejo",
      "corrupt warden financial audit",
      "unbreakable human hope"
    ],
    "mood": [
      "Heartfelt",
      "Uplifting"
    ],
    "overview": "A banker convicted of double murder despite proclaiming his innocence survives twenty years in the brutal Shawshank state penitentiary, gradually hatching an extraordinary plan of redemption.",
    "poster": "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=PLl99DlL6b4",
    "trailerYoutubeId": "PLl99DlL6b4",
    "featured": true,
    "rating": 9.3,
    "voteCount": "285k",
    "colorAccent": "#0284C7",
    "marqueeGlow": "rgba(2, 132, 199, 0.4)"
  },
  {
    "id": "pulp-fiction",
    "title": "Pulp Fiction",
    "year": 1994,
    "language": "English",
    "runtime": "2h 34m",
    "director": "Quentin Tarantino",
    "genres": [
      "Crime",
      "Drama"
    ],
    "themes": [
      "nonlinear intersecting storylines",
      "vincent vega and jules winnfield",
      "mysterious glowing briefcase",
      "diner robbery standoff",
      "cult pop culture banter"
    ],
    "mood": [
      "Adrenaline",
      "Gritty"
    ],
    "overview": "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption on the streets of Los Angeles.",
    "poster": "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=s7EdQ4FqbhY",
    "trailerYoutubeId": "s7EdQ4FqbhY",
    "featured": false,
    "rating": 8.9,
    "voteCount": "220k",
    "colorAccent": "#F59E0B",
    "marqueeGlow": "rgba(245, 158, 11, 0.35)"
  },
  {
    "id": "the-truman-show",
    "title": "The Truman Show",
    "year": 1998,
    "language": "English",
    "runtime": "1h 43m",
    "director": "Peter Weir",
    "genres": [
      "Comedy",
      "Drama",
      "Sci-Fi"
    ],
    "themes": [
      "simulated reality television",
      "in good afternoon and goodnight",
      "hidden cameras dome world",
      "escape the broadcast",
      "existential yearning for truth"
    ],
    "mood": [
      "Heartfelt",
      "Cerebral"
    ],
    "overview": "An insurance salesman discovers his entire quiet life is an elaborate reality television broadcast filmed on a massive soundstage, embarking on a daring bid for genuine freedom.",
    "poster": "https://image.tmdb.org/t/p/w500/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=dlnmQbPGuls",
    "trailerYoutubeId": "dlnmQbPGuls",
    "featured": false,
    "rating": 8.2,
    "voteCount": "135k",
    "colorAccent": "#059669",
    "marqueeGlow": "rgba(5, 150, 105, 0.3)"
  },
  {
    "id": "harry-potter-sorcerer",
    "title": "Harry Potter and the Sorcerer's Stone",
    "year": 2001,
    "language": "English",
    "runtime": "2h 32m",
    "director": "Chris Columbus",
    "genres": [
      "Adventure",
      "Fantasy"
    ],
    "themes": [
      "hogwarts school of witchcraft",
      "boy who lived destiny",
      "platform nine and three quarters",
      "philosopher's stone alchemy",
      "trio friendship"
    ],
    "mood": [
      "Uplifting",
      "Heartfelt"
    ],
    "overview": "An orphaned boy enrolls in a school of wizardry, where he learns the truth about himself, his family and the terrible evil that haunts the magical world.",
    "poster": "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hziiv14OpD73u9gAak4XDDfBKa2.jpg",
    "trailerUrl": "https://www.youtube.com/watch?v=l91Km49W9qI",
    "trailerYoutubeId": "l91Km49W9qI",
    "featured": false,
    "rating": 7.9,
    "voteCount": "145k",
    "colorAccent": "#854D0E",
    "marqueeGlow": "rgba(133, 77, 14, 0.3)"
  }
];
