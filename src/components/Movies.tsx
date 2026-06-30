import { useAppSelector } from "../store/hook";
import type { RootState } from "../store/store";
import type { Movie } from "../types/movie";
import MovieCard from "./MovieCard";
import LoadingState from "./LoadingState";
import EmptyState from "./EmptyState";

const MoviesList = () => {
	const {
		items: movies,
		loading,
		error,
	} = useAppSelector((state: RootState) => state.movies);
	const { data: lists, loading: listsLoading } = useAppSelector(
		(state: RootState) => state.lists,
	);

	if (loading || listsLoading)
		return <LoadingState message="Fetching movies and lists..." />;
	if (error)
		return <EmptyState title="Unable to load movies" description={error} />;
	if (!movies.length)
		return (
			<EmptyState
				title="No movies found"
				description="Try refreshing the page or checking back later."
			/>
		);

	return (
		<div className="movies-grid">
			{movies.map((movie: Movie) => (
				<MovieCard key={movie.id} movie={movie} lists={lists} />
			))}
		</div>
	);
};

export const MoviesA11y = () => {
	const { page, totalPages, totalResults, items } = useAppSelector(
		(s: RootState) => s.movies,
	);
	return (
		<div aria-live="polite" aria-atomic="true" className="sr-only">
			{`Showing ${items.length} results (${totalResults} total). Page ${page} of ${totalPages}.`}
		</div>
	);
};

export default MoviesList;
