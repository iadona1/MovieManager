import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import type { RootState } from "../store/store";
import { fetchListMovies } from "../features/lists/listMoviesSlice";
import LoadingState from "../components/LoadingState";
import EmptyState from "../components/EmptyState";

export default function ListDetails() {
	const { id } = useParams();
	const listId = id ? Number(id) : null;
	const dispatch = useAppDispatch();
	const { movies, listName, loading, error } = useAppSelector(
		(state: RootState) => state.listMovies,
	);

	useEffect(() => {
		if (listId) dispatch(fetchListMovies(listId));
	}, [listId, dispatch]);

	if (loading) return <LoadingState message="Loading list details..." />;
	if (error)
		return <EmptyState title="Unable to load list" description={error} />;
	if (!movies.length)
		return (
			<EmptyState
				title="This list is empty"
				description="Add movies to your list from the home page."
			>
				<div className="page-actions">
					<Link
						to={`/?focus=search&query=${encodeURIComponent(listName ?? "")}`}
						className="button button-primary"
					>
						Browse movies
					</Link>
				</div>
			</EmptyState>
		);

	return (
		<section className="page-panel">
			<div className="panel-header">
				<h1>{listName}</h1>
				<p>List contents and movie details.</p>
			</div>

			<div className="movies-grid">
				{movies.map((movie) => (
					<article key={movie.id} className="movie-card">
						<div className="poster-wrap">
							{movie.poster_path ? (
								<img
									src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
									alt={movie.title}
									className="movie-poster"
								/>
							) : (
								<div className="movie-poster movie-poster--empty">No image</div>
							)}
						</div>
						<div className="movie-card-body">
							<h3>{movie.title}</h3>
							<p className="movie-overview">
								{movie.overview || "No overview available."}
							</p>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}
