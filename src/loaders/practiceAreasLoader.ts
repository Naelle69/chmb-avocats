export type PracticeAreaDTO = {
  id: number;
  title: string;
  slug: string;
  iconKey: string | null;
  cardIntro: string | null;
  isActive: boolean;
  position: number;
};

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export async function practiceAreasLoader(): Promise<PracticeAreaDTO[]> {
  const res = await fetch(`${API_BASE_URL}/api/practice-areas`, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Response("Failed to load practice areas", { status: res.status });
  }

  const data = (await res.json()) as unknown;
  if (!Array.isArray(data)) return [];

  // On filtre/tri côté loader pour livrer directement propre au composant
  return (data as PracticeAreaDTO[])
    .filter((d) => d.isActive)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
}
