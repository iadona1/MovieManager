import type { Movie } from "./movie";

export type ListMovies = {
    items: Movie[];
    id: number;
    title: string;
    overview: string;
    poster_path: string;
};