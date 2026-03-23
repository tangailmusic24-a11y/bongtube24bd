import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContentCard } from "@/components/ContentCard";
import { searchContent, fetchAllContent } from "@/lib/api";

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  const { data: results = [] } = useQuery({
    queryKey: ["search", query],
    queryFn: () => query.trim() ? searchContent(query) : fetchAllContent(),
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-24 pb-8 container">
        <h1 className="text-3xl font-black tracking-tighter mb-6">Search</h1>

        <div className="relative mb-8 max-w-xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies, series, games..."
            className="w-full bg-secondary border border-border rounded-xl pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          {query.trim() ? `${results.length} results for "${query}"` : "Browse all content"}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {results.map((item, i) => (
            <ContentCard key={item.id} item={item} index={i} />
          ))}
        </div>
        {results.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No results found. Try a different search term.
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default SearchPage;
