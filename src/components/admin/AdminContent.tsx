import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Search, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchAllContent } from "@/lib/api";
import type { ContentRow } from "@/lib/api";
import { ContentFormModal } from "./ContentFormModal";
import { toast } from "sonner";

export function AdminContent() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<ContentRow | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const { data: items = [] } = useQuery({ queryKey: ["all-content"], queryFn: fetchAllContent });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("content").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["all-content"] });
      toast.success("Content deleted");
      setDeleteConfirm(null);
    },
  });

  const filtered = items.filter((i) =>
    i.title.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tighter">Content Management</h1>
          <p className="text-sm text-muted-foreground mt-1">{items.length} total items</p>
        </div>
        <button
          onClick={() => { setEditItem(null); setModalOpen(true); }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 active:scale-95 transition-all"
        >
          <Plus size={16} />
          Add Content
        </button>
      </div>

      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search content..."
          className="w-full bg-card border border-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-widest text-muted-foreground">Title</th>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-widest text-muted-foreground hidden md:table-cell">Category</th>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-widest text-muted-foreground hidden lg:table-cell">Year</th>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-widest text-muted-foreground hidden lg:table-cell">Rating</th>
                <th className="text-left px-4 py-3 text-xs font-mono uppercase tracking-widest text-muted-foreground hidden md:table-cell">Size</th>
                <th className="text-right px-4 py-3 text-xs font-mono uppercase tracking-widest text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-border last:border-0 hover:bg-secondary/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={item.poster_url} alt="" className="w-8 h-12 object-cover rounded" />
                      <span className="font-medium line-clamp-1">{item.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="px-2 py-0.5 bg-secondary text-xs rounded text-muted-foreground">{item.category}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell">{item.release_year}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell">{item.rating}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden md:table-cell">{item.file_size}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => { setEditItem(item); setModalOpen(true); }}
                        className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      >
                        <Pencil size={14} strokeWidth={1.5} />
                      </button>
                      {deleteConfirm === item.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => deleteMutation.mutate(item.id)}
                            className="px-2 py-1 rounded text-xs bg-destructive text-destructive-foreground font-medium"
                          >
                            Confirm
                          </button>
                          <button onClick={() => setDeleteConfirm(null)} className="p-1 rounded text-muted-foreground hover:text-foreground">
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirm(item.id)}
                          className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        >
                          <Trash2 size={14} strokeWidth={1.5} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">No content found.</div>
        )}
      </div>

      {modalOpen && (
        <ContentFormModal
          item={editItem}
          onSave={() => {
            queryClient.invalidateQueries({ queryKey: ["all-content"] });
            setModalOpen(false);
            setEditItem(null);
          }}
          onClose={() => { setModalOpen(false); setEditItem(null); }}
        />
      )}
    </div>
  );
}
