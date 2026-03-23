import { useQuery } from "@tanstack/react-query";
import { Eye, Download, Users, Film, TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { supabase } from "@/integrations/supabase/client";

function StatCard({ label, value, icon: Icon, trend }: { label: string; value: string; icon: any; trend?: number }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{label}</span>
        <Icon size={16} strokeWidth={1.5} className="text-muted-foreground" />
      </div>
      <p className="text-2xl font-black tracking-tight">{value}</p>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${trend > 0 ? "text-green-400" : "text-red-400"}`}>
          {trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(trend)}% from last month
        </div>
      )}
    </div>
  );
}

async function fetchDashboardStats() {
  const { data: content } = await supabase.from("content").select("title, category, views, downloads");
  const items = content || [];
  const totalViews = items.reduce((s, c) => s + c.views, 0);
  const totalDownloads = items.reduce((s, c) => s + c.downloads, 0);

  const categoryMap = new Map<string, number>();
  items.forEach((c) => categoryMap.set(c.category, (categoryMap.get(c.category) || 0) + 1));

  const topContent = [...items].sort((a, b) => b.views - a.views).slice(0, 5);
  const categoryBreakdown = Array.from(categoryMap.entries()).map(([category, count]) => ({ category, count }));

  // Generate mock daily data from totals
  const viewsByDay = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return {
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      views: Math.floor((totalViews / 14) * (0.7 + Math.random() * 0.6)),
      downloads: Math.floor((totalDownloads / 14) * (0.7 + Math.random() * 0.6)),
    };
  });

  return { totalContent: items.length, totalViews, totalDownloads, topContent, categoryBreakdown, viewsByDay };
}

export function AdminDashboard() {
  const { data } = useQuery({ queryKey: ["dashboard-stats"], queryFn: fetchDashboardStats });

  if (!data) return <div className="text-muted-foreground p-8">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black tracking-tighter">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of your platform's performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Content" value={data.totalContent.toLocaleString()} icon={Film} trend={8.3} />
        <StatCard label="Total Views" value={data.totalViews > 1000000 ? (data.totalViews / 1000000).toFixed(1) + "M" : data.totalViews.toLocaleString()} icon={Eye} trend={18.2} />
        <StatCard label="Total Downloads" value={data.totalDownloads > 1000 ? (data.totalDownloads / 1000).toFixed(0) + "K" : data.totalDownloads.toLocaleString()} icon={Download} trend={-3.1} />
        <StatCard label="Categories" value={data.categoryBreakdown.length.toString()} icon={Users} />
      </div>

      <div className="bg-card border border-border rounded-xl p-5">
        <h3 className="text-sm font-semibold mb-4">Views & Downloads (Last 14 Days)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.viewsByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 15%)" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: "hsl(0 0% 63%)" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(0 0% 63%)" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(0 0% 7%)",
                  border: "1px solid hsl(0 0% 15%)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
                labelStyle={{ color: "hsl(0 0% 98%)" }}
              />
              <Bar dataKey="views" fill="hsl(358 84% 47%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="downloads" fill="hsl(0 0% 40%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold mb-4">Top Content</h3>
          <div className="space-y-3">
            {data.topContent.map((c, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-muted-foreground w-5">#{i + 1}</span>
                  <span className="text-sm font-medium">{c.title}</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                  <span>{c.views.toLocaleString()} views</span>
                  <span>{c.downloads.toLocaleString()} dl</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="text-sm font-semibold mb-4">Content by Category</h3>
          <div className="space-y-3">
            {data.categoryBreakdown.map((c) => {
              const pct = Math.round((c.count / data.totalContent) * 100);
              return (
                <div key={c.category}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">{c.category}</span>
                    <span className="text-xs font-mono text-muted-foreground">{c.count} ({pct}%)</span>
                  </div>
                  <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
