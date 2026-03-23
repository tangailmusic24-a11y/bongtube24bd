export interface ContentItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  genres: string[];
  language: string;
  releaseYear: number;
  rating: number;
  fileSize: string;
  posterUrl: string;
  bannerUrl: string;
  streamUrl?: string;
  downloadLinks: { server: string; url: string; quality: string }[];
  screenshots: string[];
  views: number;
  downloads: number;
  featured?: boolean;
}

const posters = [
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1518676590747-1e3dcf5a04a4?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=400&h=600&fit=crop",
];

const banners = [
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1400&h=600&fit=crop",
];

const categories = ["Movies", "Bangla Natok", "Web Series", "Anime", "Games", "Software", "Bangla Movies", "Hindi Movies", "English Movies"];
const genres = ["Action", "Drama", "Comedy", "Thriller", "Romance", "Sci-Fi", "Horror", "Animation", "Adventure", "Fantasy"];
const languages = ["Bangla", "Hindi", "English", "Japanese", "Korean", "Dual Audio"];

function generateContent(count: number): ContentItem[] {
  const items: ContentItem[] = [];
  const titles = [
    "Shadow of the Dragon", "Midnight Echoes", "The Last Kingdom", "Cyber Dawn",
    "Natok: Hridoyer Golpo", "Shesh Pata", "The Wanderers", "Dhaka Nights",
    "Tokyo Revengers", "Attack on Titan: Final", "Oppenheimer", "Interstellar Redux",
    "The Matrix Awakens", "Blade Runner 2099", "Spirited Away HD", "One Piece Film Red",
    "Grand Theft Auto VI", "Cyberpunk 2078", "Adobe Creative Suite", "FL Studio Pro",
    "Pathaan Returns", "War 2", "Fighter Jet", "Animal Kingdom",
    "Misir Ali Omnibus", "Feluda Returns", "Debi", "Ghore Baire",
    "Breaking Bad: Complete", "Stranger Things S5", "The Witcher S4", "Squid Game S2",
    "Naruto Shippuden HD", "Dragon Ball Super", "Jujutsu Kaisen S3", "Demon Slayer: Infinity",
    "Minecraft 2.0", "Elden Ring DLC", "Windows 12 Pro", "VS Code Ultimate",
  ];

  for (let i = 0; i < count && i < titles.length; i++) {
    const cat = categories[i % categories.length];
    items.push({
      id: `content-${i + 1}`,
      title: titles[i],
      slug: titles[i].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, ""),
      description: `Experience the incredible ${titles[i]}. A masterpiece of ${cat.toLowerCase()} entertainment featuring stunning visuals, compelling storytelling, and unforgettable characters. Available in high quality for streaming and download.`,
      category: cat,
      genres: [genres[i % genres.length], genres[(i + 3) % genres.length]],
      language: languages[i % languages.length],
      releaseYear: 2022 + (i % 4),
      rating: +(7 + Math.random() * 2.5).toFixed(1),
      fileSize: `${(0.8 + Math.random() * 4).toFixed(1)}GB`,
      posterUrl: posters[i % posters.length],
      bannerUrl: banners[i % banners.length],
      downloadLinks: [
        { server: "Server 1 (High Speed)", url: "#", quality: "1080p" },
        { server: "Server 2 (Mirror)", url: "#", quality: "1080p" },
        { server: "Server 3 (720p)", url: "#", quality: "720p" },
      ],
      screenshots: [
        posters[(i + 1) % posters.length],
        posters[(i + 2) % posters.length],
        posters[(i + 3) % posters.length],
      ],
      views: Math.floor(1000 + Math.random() * 50000),
      downloads: Math.floor(500 + Math.random() * 20000),
      featured: i < 5,
    });
  }
  return items;
}

export const allContent = generateContent(40);

export const getContentByCategory = (category: string) =>
  allContent.filter((c) => c.category === category);

export const getFeaturedContent = () => allContent.filter((c) => c.featured);

export const getTrendingContent = () =>
  [...allContent].sort((a, b) => b.views + b.downloads - (a.views + a.downloads)).slice(0, 12);

export const getLatestContent = () =>
  [...allContent].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 12);

export const getContentBySlug = (slug: string) =>
  allContent.find((c) => c.slug === slug);

export const searchContent = (query: string) => {
  const q = query.toLowerCase();
  return allContent.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.genres.some((g) => g.toLowerCase().includes(q))
  );
};
