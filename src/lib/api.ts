import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type ContentRow = Tables<"content">;
export type DownloadLink = Tables<"content_download_links">;
export type Screenshot = Tables<"content_screenshots">;
export type ContentRequest = Tables<"content_requests">;

export interface ContentWithRelations extends ContentRow {
  content_download_links: DownloadLink[];
  content_screenshots: Screenshot[];
}

// Fetch all content (public)
export async function fetchAllContent() {
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

// Fetch featured content
export async function fetchFeaturedContent() {
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .eq("featured", true)
    .order("views", { ascending: false });
  if (error) throw error;
  return data;
}

// Fetch trending (by views + downloads)
export async function fetchTrendingContent() {
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .order("views", { ascending: false })
    .limit(12);
  if (error) throw error;
  return data;
}

// Fetch latest
export async function fetchLatestContent() {
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(12);
  if (error) throw error;
  return data;
}

// Fetch by category
export async function fetchContentByCategory(category: string) {
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .eq("category", category)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

// Fetch by slug with relations
export async function fetchContentBySlug(slug: string) {
  const { data, error } = await supabase
    .from("content")
    .select("*, content_download_links(*), content_screenshots(*)") 
    .eq("slug", slug)
    .single();
  if (error) throw error;
  return data as ContentWithRelations;
}

// Search content
export async function searchContent(query: string) {
  const q = `%${query}%`;
  const { data, error } = await supabase
    .from("content")
    .select("*")
    .or(`title.ilike.${q},category.ilike.${q},description.ilike.${q}`)
    .order("views", { ascending: false });
  if (error) throw error;
  return data;
}

// Fetch content requests
export async function fetchContentRequests() {
  const { data, error } = await supabase
    .from("content_requests")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

// Update request status
export async function updateRequestStatus(id: string, status: string) {
  const { error } = await supabase
    .from("content_requests")
    .update({ status })
    .eq("id", id);
  if (error) throw error;
}
