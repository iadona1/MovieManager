import { useAppSelector } from "../store/hook";
import type { Movie } from "../types/movie";
import AddToListDropdown from "./AddToListDropdown";

const MoviesList = () => {
  const { items: movies, loading, error } = useAppSelector((state: { movies: any; }) => state.movies);
  const { data: lists, loading: listsLoading } = useAppSelector((state: { lists: any; }) => state.lists);


  if (loading || listsLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      {movies.map((movie: Movie) => (
        <div key={movie.id}>
          <h3>{movie.title}</h3>
          <p>{movie.overview}</p>
          <img
            src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
            alt={movie.title}
          />
          <AddToListDropdown movieId={movie.id} lists={lists} />
        </div>
      ))}
    </div>
  );
};

export default MoviesList;