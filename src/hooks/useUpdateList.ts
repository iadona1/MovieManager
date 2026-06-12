const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const SESSION_ID = import.meta.env.VITE_TMDB_SESSION_ID as string;
const BASE4_URL = import.meta.env.VITE_TMDB_BASE4_URL as string;

const jsonHeaders = {
  "Content-Type": "application/json;charset=utf-8",
  Accept: "application/json",
};

export async function updateList({
  listId,
  name,
  description,
  iso_639_1: language,
}: {
  listId: number;
  name: string;
  description: string;
  iso_639_1: string;
}): Promise<void> {
  const res = await fetch(
    `${BASE4_URL}/list/${listId}?api_key=${API_KEY}&session_id=${SESSION_ID}`,
    {
      method: "PUT",
      headers: jsonHeaders,
      body: JSON.stringify({ name, description, iso_639_1: language }),
    }
  );
  if (!res.ok) throw new Error("Failed to update list");
}