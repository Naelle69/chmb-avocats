import type { PracticeAreaDetail, PracticeAreaListItem } from "../types/practiceArea";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8000";

async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export function getPracticeAreas(): Promise<PracticeAreaListItem[]> {
  return apiGet<PracticeAreaListItem[]>("/api/practice-areas");
}

export function getPracticeAreaBySlug(slug: string): Promise<PracticeAreaDetail> {
  return apiGet<PracticeAreaDetail>(`/api/practice-areas/${encodeURIComponent(slug)}`);
}
