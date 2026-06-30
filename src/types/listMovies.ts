import type { Movie } from "./movie";

export type ListMovieItem = Movie;

export type ListDetails = {
  id: number;
  name: string;
  description: string;
  item_count: number;
  iso_639_1: string;
  items: Movie[];
  favorite_count?: number;
  poster_path?: string | null;
};
