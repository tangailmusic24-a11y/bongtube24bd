import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContentCard } from "@/components/ContentCard";
import { fetchContentBySlug, fetchContentByCategory } from "@/lib/api";
import { Play, Download, Star, Calendar, Globe, HardDrive, Eye, ArrowDown } from "lucide-react";

const ContentDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const { data: item, isLoading } = useQuery({
    queryKey: ["content", slug],
    queryFn: () => fetchContentBySlug(slug || ""),
    enabled: !!slug,
  });

  const { data: related = [] } = useQuery({
    queryKey: ["related", item?.category],
    queryFn: () => fetchContentByCategory(item!.category),
    enabled: !!item?.category,
    select: (data) => data.filter((c) => c.id !== item?.id).slice(0, 6),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 text-center text-muted-foreground">Loading...</div>
        <Footer />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 text-center text-muted-foreground">Content not found.</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Banner */}
      <div className="relative w-full h-[50vh] md:h-[60vh]">
        <img src={item.banner_url} alt={item.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="container -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0 w-48 md:w-64">
            <img src={item.poster_url} alt={item.title} className="w-full rounded-xl shadow-card" />
          </div>

          {/* Info */}
          <div className="flex-1 pt-4">
            <span className="inline-block px-2 py-1 bg-primary/20 text-primary text-xs font-bold rounded-sm uppercase tracking-wider mb-3">
              {item.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">{item.title}</h1>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-2xl">{item.description}</p>

            {/* Meta */}
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                { icon: Star, label: `${item.rating}/10`, color: "text-yellow-400" },
                { icon: Calendar, label: `${item.release_year}` },
                { icon: Globe, label: item.language },
                { icon: HardDrive, label: item.file_size },
                { icon: Eye, label: `${item.views.toLocaleString()} views` },
                { icon: ArrowDown, label: `${item.downloads.toLocaleString()} downloads` },
              ].map((m, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <m.icon size={14} strokeWidth={1.5} className={m.color || ""} />
                  <span className="font-mono text-xs">{m.label}</span>
                </div>
              ))}
            </div>

            {/* Genres */}
            <div className="flex gap-2 mb-6">
              {item.genres.map((g) => (
                <span key={g} className="px-3 py-1 rounded-lg bg-secondary text-xs font-medium text-muted-foreground border border-border">
                  {g}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mb-8">
              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all">
                <Play size={16} fill="currentColor" />
                Watch Now
              </button>
            </div>
          </div>
        </div>

        {/* Video Player */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight mb-4">🎬 Player</h2>
          {item.stream_url ? (
            <video
              src={item.stream_url}
              controls
              className="w-full aspect-video rounded-xl border border-border bg-black"
              poster={item.banner_url}
            />
          ) : (
            <div className="aspect-video bg-secondary rounded-xl border border-border flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Play size={48} strokeWidth={1} className="mx-auto mb-2 text-primary" />
                <p className="text-sm">স্ট্রিমিং ফাইল এখনো যোগ করা হয়নি</p>
              </div>
            </div>
          )}
        </section>

        {/* Screenshots */}
        {item.content_screenshots.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight mb-4">📸 Screenshots</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {item.content_screenshots.map((s) => (
                <img key={s.id} src={s.image_url} alt="Screenshot" loading="lazy" className="w-full aspect-video object-cover rounded-xl border border-border" />
              ))}
            </div>
          </section>
        )}

        {/* Download Links */}
        {item.content_download_links.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight mb-4">⬇️ Download Links</h2>
            <div className="space-y-3">
              {item.content_download_links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Download size={18} strokeWidth={1.5} className="text-primary" />
                    <span className="text-sm font-medium">{link.server}</span>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                    {link.quality}
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight mb-4">Related Content</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {related.map((r, i) => (
                <ContentCard key={r.id} item={r} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ContentDetailPage;
