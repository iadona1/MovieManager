import type { List } from "./list";

export type ListResult = {
    id: number;
    name: string;
    movies: any;
    page: number;
    results: List[];
    total_pages: number;
    total_results: number;
}