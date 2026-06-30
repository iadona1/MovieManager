import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import MoviesList from "../components/Movies";
import SearchBar from "../components/SearchBar";
import { fetchMovies, fetchSearchMovies } from "../features/movies/moviesSlice";
import useDebounce from "../hooks/useDebounce";
import { useRef } from "react";

const Home: React.FC = () => {
	const dispatch = useAppDispatch();
	const [searchParams, setSearchParams] = useSearchParams();
	const query = useMemo(() => searchParams.get("query") ?? "", [searchParams]);
	const focusSearch = useMemo(
		() => searchParams.get("focus") === "search",
		[searchParams],
	);

	// local input state so we can debounce updates to the URL
	const [input, setInput] = useState<string>(query);
	const debouncedInput = useDebounce(input, 450);

	const moviesLoading = useAppSelector((s) => s.movies.loading);

	const currentPage = useAppSelector((s) => s.movies.page);
	const totalPages = useAppSelector((s) => s.movies.totalPages);

	useEffect(() => {
		const page = parseInt(searchParams.get("page") ?? "1", 10) || 1;
		if (query.trim()) {
			dispatch(fetchSearchMovies({ query: query.trim(), page }));
		} else {
			dispatch(fetchMovies());
		}
	}, [dispatch, query, searchParams]);

	const handleSearch = (value: string) => {
		setInput(value);
	};

	const goToPage = (newPage: number) => {
		const focus = searchParams.get("focus");
		const params: Record<string, string> = {
			query: query.trim(),
			page: String(newPage),
		};
		if (focus === "search") params.focus = focus;
		setSearchParams(params);
	};

	// infinite scroll
	const [infinite, setInfinite] = useState(false);
	const observerRef = useRef<IntersectionObserver | null>(null);
	const sentinelRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!infinite) return;
		const sentinel = sentinelRef.current;
		if (!sentinel) return;
		observerRef.current = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (
						entry.isIntersecting &&
						!moviesLoading &&
						currentPage < totalPages
					) {
						goToPage(currentPage + 1);
					}
				});
			},
			{ root: null, rootMargin: "200px", threshold: 0.1 },
		);
		observerRef.current.observe(sentinel);
		return () => observerRef.current?.disconnect();
	}, [infinite, moviesLoading, currentPage, totalPages]);

	// when debounced input changes, update the URL (which triggers search dispatch)
	useEffect(() => {
		const trimmed = debouncedInput.trim();
		if (trimmed) {
			// preserve focus flag if present
			const focus = searchParams.get("focus");
			if (focus === "search")
				setSearchParams({ query: trimmed, focus, page: "1" });
			else setSearchParams({ query: trimmed, page: "1" });
		} else {
			searchParams.delete("query");
			searchParams.delete("focus");
			searchParams.delete("page");
			setSearchParams(searchParams);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [debouncedInput]);

	return (
		<section className="page-home">
			<div className="page-hero">
				<div className="page-intro">
					<p className="eyebrow">TMDB movie discovery</p>
					<h1>Movie Explorer</h1>
					<p>
						Browse popular movies, organize your favorites, and manage your TMDB
						lists with a single click.
					</p>
				</div>

				<div className="page-actions page-actions--hero">
					<Link to="/create-list" className="button button-primary">
						Create a new list
					</Link>
					<Link to="/my-lists" className="button button-secondary">
						View my lists
					</Link>
				</div>
			</div>

			<div className="page-toolbar">
				<SearchBar
					query={input}
					onChange={handleSearch}
					autoFocus={focusSearch}
					highlight={focusSearch}
					loading={moviesLoading}
				/>

				<div
					className="infinite-toggle"
					style={{ textAlign: "center", marginTop: 8 }}
				>
					<label style={{ cursor: "pointer" }}>
						<input
							type="checkbox"
							checked={infinite}
							onChange={(e) => setInfinite(e.target.checked)}
						/>
						Enable infinite scroll
					</label>
				</div>
			</div>

			<MoviesList />

			{query && (
				<div className="pagination">
					<button
						type="button"
						onClick={() => goToPage(Math.max(1, currentPage - 1))}
						disabled={currentPage <= 1}
					>
						Prev
					</button>
					<span>
						Page {currentPage} of {totalPages}
					</span>
					<button
						type="button"
						onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
						disabled={currentPage >= totalPages}
					>
						Next
					</button>
				</div>
			)}

			<div ref={sentinelRef} style={{ height: 1 }} />

			<div className="page-actions">
				<Link to="/create-list" className="button button-primary">
					Create a new list
				</Link>
				<Link to="/my-lists" className="button button-secondary">
					View my lists
				</Link>
			</div>
		</section>
	);
};

export default Home;
