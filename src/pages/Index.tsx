import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSlider } from "@/components/HeroSlider";
import { ContentRow } from "@/components/ContentRow";
import {
  fetchFeaturedContent,
  fetchTrendingContent,
  fetchLatestContent,
  fetchContentByCategory,
} from "@/lib/api";

const Index = () => {
  const { data: featured = [] } = useQuery({ queryKey: ["featured"], queryFn: fetchFeaturedContent });
  const { data: trending = [] } = useQuery({ queryKey: ["trending"], queryFn: fetchTrendingContent });
  const { data: latest = [] } = useQuery({ queryKey: ["latest"], queryFn: fetchLatestContent });
  const { data: natok = [] } = useQuery({ queryKey: ["category", "Bangla Natok"], queryFn: () => fetchContentByCategory("Bangla Natok") });
  const { data: webSeries = [] } = useQuery({ queryKey: ["category", "Web Series"], queryFn: () => fetchContentByCategory("Web Series") });
  const { data: anime = [] } = useQuery({ queryKey: ["category", "Anime"], queryFn: () => fetchContentByCategory("Anime") });
  const { data: banglaMovies = [] } = useQuery({ queryKey: ["category", "Bangla Movies"], queryFn: () => fetchContentByCategory("Bangla Movies") });
  const { data: games = [] } = useQuery({ queryKey: ["category", "Games"], queryFn: () => fetchContentByCategory("Games") });
  const { data: software = [] } = useQuery({ queryKey: ["category", "Software"], queryFn: () => fetchContentByCategory("Software") });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSlider items={featured} />
      <div className="space-y-2">
        <ContentRow title="🔥 Trending Now" items={trending} />
        <ContentRow title="⚡ Latest Uploads" items={latest} />
        <ContentRow title="🎭 Bangla Natok" items={natok} viewAllPath="/category/bangla-natok" />
        <ContentRow title="📺 Web Series" items={webSeries} viewAllPath="/category/web-series" />
        <ContentRow title="🎌 Anime" items={anime} viewAllPath="/category/anime" />
        <ContentRow title="🎬 Bangla Movies" items={banglaMovies} viewAllPath="/category/bangla-movies" />
        <ContentRow title="🎮 Games" items={games} viewAllPath="/category/games" />
        <ContentRow title="💻 Software" items={software} viewAllPath="/category/software" />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
