import { Link } from "react-router-dom";
import { Send, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50 mt-16">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="text-2xl font-black tracking-tighter">
              <span className="text-primary">Bong</span>Tube<span className="text-primary">24</span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Your Ultimate Entertainment Hub. Stream instantly. Download forever.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                <Send size={18} strokeWidth={1.5} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                <Facebook size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Browse</h4>
            <ul className="space-y-2">
              {["Movies", "Bangla Natok", "Web Series", "Anime", "Games"].map((l) => (
                <li key={l}>
                  <Link to={`/category/${l.toLowerCase().replace(/ /g, "-")}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Contact", "DMCA Policy", "Privacy Policy", "Terms of Service"].map((l) => (
                <li key={l}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4">Join Community</h4>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[hsl(200,80%,45%)] text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all"
            >
              <Send size={16} strokeWidth={1.5} />
              Join Telegram
            </a>
            <a
              href="#"
              className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[hsl(221,44%,41%)] text-primary-foreground text-sm font-semibold hover:brightness-110 transition-all"
            >
              <Facebook size={16} strokeWidth={1.5} />
              Follow on Facebook
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} BongTube24. All rights reserved. For educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
