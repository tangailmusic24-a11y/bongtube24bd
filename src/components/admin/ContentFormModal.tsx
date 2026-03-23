import { useState } from "react";
import { X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { ContentRow } from "@/lib/api";
import { toast } from "sonner";
import { FileUploader } from "./FileUploader";

const categories = ["Movies", "Bangla Movies", "Hindi Movies", "English Movies", "Bangla Natok", "Web Series", "Anime", "Games", "Software"];
const languages = ["Bangla", "Hindi", "English", "Japanese", "Korean", "Dual Audio"];
const genresList = ["Action", "Drama", "Comedy", "Thriller", "Romance", "Sci-Fi", "Horror", "Animation", "Adventure", "Fantasy"];

interface Props {
  item: ContentRow | null;
  onSave: () => void;
  onClose: () => void;
}

export function ContentFormModal({ item, onSave, onClose }: Props) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: item?.title || "",
    description: item?.description || "",
    category: item?.category || categories[0],
    genres: item?.genres || [],
    language: item?.language || languages[0],
    release_year: item?.release_year || new Date().getFullYear(),
    rating: item?.rating || 7.0,
    file_size: item?.file_size || "1.5GB",
    poster_url: item?.poster_url || "",
    banner_url: item?.banner_url || "",
    stream_url: item?.stream_url || "",
    featured: item?.featured || false,
    downloadLinks: [{ server: "Server 1", url: "", quality: "1080p" }],
  });

  const update = (key: string, value: any) => setForm((f) => ({ ...f, [key]: value }));

  const toggleGenre = (g: string) => {
    update("genres", form.genres.includes(g) ? form.genres.filter((x) => x !== g) : [...form.genres, g]);
  };

  const updateDL = (i: number, key: string, val: string) => {
    const links = [...form.downloadLinks];
    links[i] = { ...links[i], [key]: val };
    update("downloadLinks", links);
  };

  const addDL = () => update("downloadLinks", [...form.downloadLinks, { server: `Server ${form.downloadLinks.length + 1}`, url: "", quality: "1080p" }]);
  const removeDL = (i: number) => update("downloadLinks", form.downloadLinks.filter((_, idx) => idx !== i));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+$/, "");
      const contentData = {
        title: form.title,
        slug,
        description: form.description,
        category: form.category,
        genres: form.genres,
        language: form.language,
        release_year: form.release_year,
        rating: form.rating,
        file_size: form.file_size,
        poster_url: form.poster_url,
        banner_url: form.banner_url,
        stream_url: form.stream_url || null,
        featured: form.featured,
      };

      if (item) {
        const { error } = await supabase.from("content").update(contentData).eq("id", item.id);
        if (error) throw error;
        toast.success("Content updated");
      } else {
        const { data, error } = await supabase.from("content").insert(contentData).select().single();
        if (error) throw error;
        // Insert download links
        if (form.downloadLinks.length > 0 && data) {
          const links = form.downloadLinks.map((dl) => ({
            content_id: data.id,
            server: dl.server,
            url: dl.url || "#",
            quality: dl.quality,
          }));
          await supabase.from("content_download_links").insert(links);
        }
        toast.success("Content added");
      }
      onSave();
    } catch {
      toast.error("You are not authorized or the save failed.");
    } finally {
      setSaving(false);
    }
  };

  const inputCls = "w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary";
  const labelCls = "block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5";

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-10 px-4">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-card border border-border rounded-xl p-6 scrollbar-hide">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black tracking-tighter">{item ? "Edit Content" : "Add New Content"}</h2>
          <button onClick={onClose} className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className={labelCls}>Title</label>
            <input value={form.title} onChange={(e) => update("title", e.target.value)} required className={inputCls} placeholder="Enter title..." />
          </div>

          <div>
            <label className={labelCls}>Description</label>
            <textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} className={inputCls} placeholder="Enter description..." />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Category</label>
              <select value={form.category} onChange={(e) => update("category", e.target.value)} className={inputCls}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Language</label>
              <select value={form.language} onChange={(e) => update("language", e.target.value)} className={inputCls}>
                {languages.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Year</label>
              <input type="number" value={form.release_year} onChange={(e) => update("release_year", +e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Rating</label>
              <input type="number" step="0.1" min="0" max="10" value={form.rating} onChange={(e) => update("rating", +e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>File Size</label>
              <input value={form.file_size} onChange={(e) => update("file_size", e.target.value)} className={inputCls} placeholder="e.g. 1.5GB" />
            </div>
          </div>

          <div>
            <label className={labelCls}>Genres</label>
            <div className="flex flex-wrap gap-2">
              {genresList.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => toggleGenre(g)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    form.genres.includes(g)
                      ? "bg-primary/20 border-primary/50 text-primary"
                      : "bg-secondary border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <FileUploader
            label="Poster Image"
            value={form.poster_url}
            onChange={(url) => update("poster_url", url)}
            folder="posters"
          />

          <FileUploader
            label="Banner Image"
            value={form.banner_url}
            onChange={(url) => update("banner_url", url)}
            folder="banners"
          />

          <FileUploader
            label="Streaming Video (ফাইল বা রিমোট লিংক)"
            value={form.stream_url}
            onChange={(url) => update("stream_url", url)}
            folder="streaming"
            accept="video/*,audio/*"
          />

          <div className="flex items-center gap-2">
            <input type="checkbox" checked={form.featured} onChange={(e) => update("featured", e.target.checked)} id="featured" className="rounded" />
            <label htmlFor="featured" className="text-sm text-muted-foreground">Featured content</label>
          </div>

          {!item && (
            <div>
              <label className={labelCls}>Download Links</label>
              <div className="space-y-4">
                {form.downloadLinks.map((dl, i) => (
                  <div key={i} className="p-3 rounded-lg border border-border bg-background space-y-2">
                    <div className="flex gap-2 items-center">
                      <input value={dl.server} onChange={(e) => updateDL(i, "server", e.target.value)} className={inputCls + " flex-1"} placeholder="Server name" />
                      <select value={dl.quality} onChange={(e) => updateDL(i, "quality", e.target.value)} className={inputCls + " w-24"}>
                        <option>720p</option>
                        <option>1080p</option>
                        <option>4K</option>
                      </select>
                      {form.downloadLinks.length > 1 && (
                        <button type="button" onClick={() => removeDL(i)} className="p-2 text-muted-foreground hover:text-destructive">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                    <FileUploader
                      label={`Download File/URL - ${dl.server}`}
                      value={dl.url}
                      onChange={(url) => updateDL(i, "url", url)}
                      folder="downloads"
                    />
                  </div>
                ))}
              </div>
              <button type="button" onClick={addDL} className="mt-2 text-xs text-primary hover:underline">+ Add Server</button>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-border">
            <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-lg bg-secondary text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 active:scale-95 transition-all disabled:opacity-50">
              {saving ? "Saving..." : item ? "Save Changes" : "Add Content"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
