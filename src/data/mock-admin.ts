import { ContentItem } from "./mock-content";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "moderator";
  joinedAt: string;
  status: "active" | "banned" | "pending";
  avatar?: string;
}

export interface AnalyticsData {
  totalUsers: number;
  totalContent: number;
  totalViews: number;
  totalDownloads: number;
  viewsByDay: { date: string; views: number; downloads: number }[];
  topContent: { title: string; views: number; downloads: number }[];
  categoryBreakdown: { category: string; count: number }[];
}

const names = [
  "Rahim Ahmed", "Fatima Begum", "Karim Hassan", "Nusrat Jahan", "Tanvir Islam",
  "Ayesha Siddiqui", "Imran Khan", "Sabrina Akter", "Masud Rana", "Priya Das",
  "Arif Hossain", "Luna Rahman", "Shakib Al", "Mithila Farjana", "Rafiq Uddin",
];

export const mockUsers: AdminUser[] = names.map((name, i) => ({
  id: `user-${i + 1}`,
  name,
  email: `${name.toLowerCase().replace(/ /g, ".")}@email.com`,
  role: i === 0 ? "admin" : i < 3 ? "moderator" : "user",
  joinedAt: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  status: i === 12 ? "banned" : i === 14 ? "pending" : "active",
}));

export const mockAnalytics: AnalyticsData = {
  totalUsers: 12847,
  totalContent: 1243,
  totalViews: 2847561,
  totalDownloads: 894322,
  viewsByDay: Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return {
      date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      views: Math.floor(15000 + Math.random() * 25000),
      downloads: Math.floor(5000 + Math.random() * 12000),
    };
  }),
  topContent: [
    { title: "Shadow of the Dragon", views: 48210, downloads: 22150 },
    { title: "Oppenheimer", views: 41830, downloads: 19400 },
    { title: "Attack on Titan: Final", views: 38920, downloads: 17800 },
    { title: "Dhaka Nights", views: 35100, downloads: 15600 },
    { title: "The Matrix Awakens", views: 31450, downloads: 14200 },
  ],
  categoryBreakdown: [
    { category: "Movies", count: 420 },
    { category: "Bangla Natok", count: 310 },
    { category: "Web Series", count: 180 },
    { category: "Anime", count: 150 },
    { category: "Games", count: 98 },
    { category: "Software", count: 85 },
  ],
};
