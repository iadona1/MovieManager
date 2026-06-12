const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const SESSION_ID = import.meta.env.VITE_TMDB_SESSION_ID;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;

export async function addMovieToTMDBList(listId: number, movieId: number) {
  const response = await fetch(
    `${BASE_URL}/list/${listId}/add_item?api_key=${API_KEY}&session_id=${SESSION_ID}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        media_id: movieId,
      }),
    }
  );

  const data = await response.json();
  return data;
}