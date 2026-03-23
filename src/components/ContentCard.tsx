import { Link } from "react-router-dom";
import { Play, Download, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { ContentRow } from "@/lib/api";

interface ContentCardProps {
  item: ContentRow;
  index?: number;
}

export function ContentCard({ item, index = 0 }: ContentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link
        to={`/content/${item.slug}`}
        className="group relative block aspect-[2/3] overflow-hidden rounded-xl bg-secondary shadow-card transition-all duration-300 hover:scale-[1.03] hover:z-10 hover:shadow-glow"
      >
        <img
          src={item.poster_url}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <span className="absolute top-2 right-2 bg-primary text-[10px] px-1.5 py-0.5 font-bold rounded-sm text-primary-foreground">
          {item.category}
        </span>
        <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-[11px] px-1.5 py-0.5 rounded-sm text-foreground">
          <Star size={10} className="text-yellow-400 fill-yellow-400" />
          {item.rating}
        </div>
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
          <button className="p-3 rounded-full bg-primary text-primary-foreground hover:brightness-110 active:scale-95 transition-all">
            <Play size={20} fill="currentColor" />
          </button>
          <button className="p-3 rounded-full bg-secondary/80 backdrop-blur-sm text-foreground hover:bg-secondary transition-all active:scale-95">
            <Download size={20} strokeWidth={1.5} />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <h3 className="text-sm font-medium leading-tight text-foreground line-clamp-2">
            {item.title}
          </h3>
          <div className="mt-1.5 flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
            <span>{item.release_year}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
            <span>{item.file_size}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
