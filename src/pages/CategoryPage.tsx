import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContentCard } from "@/components/ContentCard";
import { fetchContentByCategory, fetchAllContent } from "@/lib/api";

const categoryMap: Record<string, string> = {
  movies: "Movies",
  "bangla-movies": "Bangla Movies",
  "hindi-movies": "Hindi Movies",
  "english-movies": "English Movies",
  "bangla-natok": "Bangla Natok",
  "web-series": "Web Series",
  anime: "Anime",
  games: "Games",
  software: "Software",
};

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const categoryName = categoryMap[category || ""] || category || "All";

  const isMovies = category === "movies";

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["category-page", category],
    queryFn: () => isMovies ? fetchAllContent() : fetchContentByCategory(categoryName),
    select: (data) => isMovies ? data.filter((c) => c.category.includes("Movies")) : data,
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-8 container">
        <h1 className="text-3xl md:text-4xl font-black tracking-tighter mb-2">{categoryName}</h1>
        <p className="text-sm text-muted-foreground mb-8">
          {isLoading ? "Loading..." : `${items.length} titles available`}
        </p>

        {items.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {items.map((item, i) => (
              <ContentCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : !isLoading ? (
          <div className="text-center py-20 text-muted-foreground">
            <p>No content available in this category yet.</p>
          </div>
        ) : null}
      </div>
      <Footer />
    </div>
  );
};

export default CategoryPage;
