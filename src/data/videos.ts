export interface VideoStory {
  id: string;
  title: string;
  category: string;
  location: string;
  coordinates: string;
  duration: string;
  synopsis: string;
  thumbnail: string;
  youtubeUrl: string;
  youtubeId?: string;
  isFeatured?: boolean;
}

export const FEATURED_STORIES: VideoStory[] = [
  {
    id: "chimneys-uk",
    title: "Why English Houses Have So Many Useless Chimneys",
    category: "Architecture & Heritage",
    location: "Lancashire & Yorkshire",
    coordinates: "53°45'N 2°24'W",
    duration: "14:28",
    synopsis:
      "Look across any British skyline and you'll see thousands of brick chimneys that haven't produced smoke in sixty years. Discover the tax laws, coal fires, and domestic revolutions that left millions of English houses with architectural ghosts.",
    thumbnail: "/images/chimneys.jpg",
    youtubeUrl: "https://www.youtube.com/@BritainOffMap0",
    youtubeId: "dQw4w9WgXcQ", // fallback placeholder ID, links to official channel
    isFeatured: true,
  },
  {
    id: "county-durham-houses",
    title: "Inside Britain's £30,000 Terraces: The Story of Ferryhill & Shildon",
    category: "Housing & Communities",
    location: "County Durham",
    coordinates: "54°41'N 1°33'W",
    duration: "18:42",
    synopsis:
      "In parts of the former Durham coalfield, entire Victorian family homes sell for less than a London house deposit. What happened to these former railway and colliery hubs when the pits closed?",
    thumbnail: "/images/hero-street.jpg",
    youtubeUrl: "https://www.youtube.com/@BritainOffMap0",
    youtubeId: "dQw4w9WgXcQ",
    isFeatured: false,
  },
  {
    id: "dunwich-sunken-city",
    title: "The Lost Medieval City Swallowed By The Sea",
    category: "Lost Places",
    location: "Suffolk Coast",
    coordinates: "52°16'N 1°37'E",
    duration: "16:15",
    synopsis:
      "Eight centuries ago, Dunwich was an international maritime powerhouse rivaling London. Today, eight medieval churches and an entire port city lie beneath the crashing grey waves of the North Sea.",
    thumbnail: "/images/dunwich.jpg",
    youtubeUrl: "https://www.youtube.com/@BritainOffMap0",
    youtubeId: "dQw4w9WgXcQ",
    isFeatured: false,
  },
  {
    id: "coastal-faded-grandeur",
    title: "Beyond the Postcard: The Real State of Britain's Seaside Resorts",
    category: "Coastal Britain",
    location: "Yorkshire Coast & North Wales",
    coordinates: "54°17'N 0°24'W",
    duration: "21:05",
    synopsis:
      "From Victorian iron piers to abandoned seaside ballrooms. An unflinching documentary journey examining how cheap overseas flights and seasonal economic decline altered Britain's coast.",
    thumbnail: "/images/coastal-pier.jpg",
    youtubeUrl: "https://www.youtube.com/@BritainOffMap0",
    youtubeId: "dQw4w9WgXcQ",
    isFeatured: false,
  },
];
