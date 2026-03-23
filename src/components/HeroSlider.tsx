import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Play, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { ContentRow } from "@/lib/api";

interface HeroSliderProps {
  items: ContentRow[];
}

export function HeroSlider({ items }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (items.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [items.length]);

  const item = items[current];
  if (!item) return null;

  return (
    <section className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img src={item.banner_url} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 pb-16 md:pb-20">
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <span className="inline-block px-2 py-1 bg-primary/20 text-primary text-xs font-bold rounded-sm uppercase tracking-wider mb-3">
                {item.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-none mb-4">
                {item.title}
              </h1>
              <p className="text-sm md:text-base text-muted-foreground line-clamp-2 mb-6 max-w-lg">
                {item.description}
              </p>
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-6">
                <span>{item.release_year}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                <span>{item.rating} ★</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                <span>{item.file_size}</span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
                <span>{item.language}</span>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to={`/content/${item.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <Play size={16} fill="currentColor" />
                  Watch Now
                </Link>
                <Link
                  to={`/content/${item.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary border border-border text-foreground text-sm font-semibold hover:bg-muted hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <Download size={16} strokeWidth={1.5} />
                  Download
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-6 right-4 md:right-8 flex items-center gap-2">
        <button
          onClick={() => setCurrent((c) => (c - 1 + items.length) % items.length)}
          className="p-2 rounded-full bg-secondary/80 backdrop-blur-sm text-foreground hover:bg-primary transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="flex gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === current ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => setCurrent((c) => (c + 1) % items.length)}
          className="p-2 rounded-full bg-secondary/80 backdrop-blur-sm text-foreground hover:bg-primary transition-colors"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
