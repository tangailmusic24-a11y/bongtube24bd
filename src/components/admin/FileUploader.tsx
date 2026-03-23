import { useState, useRef } from "react";
import { Upload, Link, X, Loader2, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Props {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  accept?: string;
}

export function FileUploader({ label, value, onChange, folder = "uploads", accept = "image/*,video/*,application/*" }: Props) {
  const [mode, setMode] = useState<"file" | "url">("file");
  const [uploading, setUploading] = useState(false);
  const [remoteUrl, setRemoteUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File) => {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error } = await supabase.storage
        .from("content-media")
        .upload(path, file, { upsert: true });

      if (error) throw error;

      const { data: publicUrl } = supabase.storage
        .from("content-media")
        .getPublicUrl(path);

      onChange(publicUrl.publicUrl);
      toast.success("ফাইল আপলোড সফল হয়েছে");
    } catch {
      toast.error("আপলোড ব্যর্থ হয়েছে। অনুমতি নেই বা লিংক/ফাইল অবৈধ।");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleRemoteUrl = () => {
    if (remoteUrl.trim()) {
      onChange(remoteUrl.trim());
      setRemoteUrl("");
      toast.success("রিমোট লিংক সেট করা হয়েছে");
    }
  };

  const inputCls =
    "w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary";
  const labelCls =
    "block text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1.5";

  return (
    <div>
      <label className={labelCls}>{label}</label>

      {/* Mode toggle */}
      <div className="flex gap-1 mb-2">
        <button
          type="button"
          onClick={() => setMode("file")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            mode === "file"
              ? "bg-primary/20 border-primary/50 text-primary"
              : "bg-secondary border-border text-muted-foreground hover:text-foreground"
          }`}
        >
          <Upload size={12} /> ফাইল আপলোড
        </button>
        <button
          type="button"
          onClick={() => setMode("url")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            mode === "url"
              ? "bg-primary/20 border-primary/50 text-primary"
              : "bg-secondary border-border text-muted-foreground hover:text-foreground"
          }`}
        >
          <Link size={12} /> রিমোট লিংক
        </button>
      </div>

      {mode === "file" ? (
        <div>
          <input
            ref={fileRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-border text-sm text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors disabled:opacity-50"
          >
            {uploading ? (
              <>
                <Loader2 size={16} className="animate-spin" /> আপলোড হচ্ছে...
              </>
            ) : (
              <>
                <Upload size={16} /> ফাইল সিলেক্ট করুন (কোন সাইজ লিমিট নেই)
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <input
            value={remoteUrl}
            onChange={(e) => setRemoteUrl(e.target.value)}
            className={inputCls + " flex-1"}
            placeholder="https://example.com/image.jpg"
          />
          <button
            type="button"
            onClick={handleRemoteUrl}
            className="px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all"
          >
            সেট
          </button>
        </div>
      )}

      {/* Preview */}
      {value && (
        <div className="mt-2 flex items-center gap-2">
          <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-border bg-secondary">
            <img
              src={value}
              alt="preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground truncate">{value}</p>
            <div className="flex items-center gap-1 text-xs text-green-500 mt-0.5">
              <CheckCircle size={10} /> সেট করা হয়েছে
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange("")}
            className="p-1.5 rounded text-muted-foreground hover:text-destructive transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
