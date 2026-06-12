import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import { fetchListMovies } from "../store/ListMovieSlice";

export default function ListDetails() {
  const { id } = useParams();
  const listId = id ? Number(id) : null;
  const dispatch = useAppDispatch();
  const { movies, listName, loading, error } = useAppSelector((state) => state.listMovies);

  useEffect(() => {
    if (listId) dispatch(fetchListMovies(listId));
  }, [listId, dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>{listName}</h2>
      {movies.length === 0 ? (
        <p>No movies in this list.</p>
      ) : (
        movies.map((movie) => (
          <div key={movie.id}>
            <h3>{movie.title}</h3>
            <p>{movie.overview}</p>
            <img
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
            />
          </div>
        ))
      )}
    </div>
  );
}