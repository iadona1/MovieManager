import type { Movie } from "../types/movie";
import AddToListDropdown from "./AddToListDropdown";
import type { ListResult } from "../types/listresult";

interface MovieCardProps {
	movie: Movie;
	lists: ListResult | null;
}

export default function MovieCard({ movie, lists }: MovieCardProps) {
	return (
		<article className="movie-card">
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
				<p className="movie-meta">
					{movie.release_date ? movie.release_date.slice(0, 4) : "Unknown year"}
					{movie.vote_average != null
						? ` • ${movie.vote_average.toFixed(1)}/10`
						: ""}
				</p>
				<p className="movie-overview">
					{movie.overview || "No description available."}
				</p>
				<div className="movie-actions">
					<AddToListDropdown movieId={movie.id} movie={movie} lists={lists} />
					{/* Announce when a movie is added to a list */}
				</div>
			</div>
		</article>
	);
}
