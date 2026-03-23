import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ContentCard } from "./ContentCard";
import type { ContentRow as ContentRowType } from "@/lib/api";

interface ContentRowProps {
  title: string;
  items: ContentRowType[];
  viewAllPath?: string;
}

export function ContentRow({ title, items, viewAllPath }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  if (items.length === 0) return null;

  return (
    <section className="py-6">
      <div className="container">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
          {viewAllPath && (
            <a href={viewAllPath} className="text-xs font-mono uppercase tracking-widest text-primary hover:underline">
              View All →
            </a>
          )}
        </div>
      </div>

      <div className="relative group/row">
        <button
          onClick={() => scroll("left")}
          className="absolute left-1 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/70 backdrop-blur-sm text-foreground opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-primary"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-1 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/70 backdrop-blur-sm text-foreground opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-primary"
        >
          <ChevronRight size={20} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto scrollbar-hide px-4 md:px-[max(1rem,calc((100vw-1400px)/2+1rem))]"
        >
          {items.map((item, i) => (
            <div key={item.id} className="shrink-0 w-[140px] sm:w-[160px] md:w-[180px]">
              <ContentCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
