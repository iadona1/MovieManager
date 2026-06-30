import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import LoadingState from "./components/LoadingState";
import ToastProvider from "./components/ToastProvider";
import { exchangeForAccessToken } from "./hooks/useAuth";
import { useAppDispatch } from "./store/hook";
import { fetchMovies } from "./features/movies/moviesSlice";
import { fetchLists } from "./features/lists/listsSlice";
import "./App.css";

const Home = lazy(() => import("./pages/Home"));
const CreateListPage = lazy(() => import("./pages/CreateListPage"));
const MyListsPage = lazy(() => import("./pages/MyList"));
const ListPage = lazy(() => import("./pages/ListPage"));
const EditListPage = lazy(() => import("./pages/EditListPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
	const dispatch = useAppDispatch();

	useEffect(() => {
		dispatch(fetchMovies());
		dispatch(fetchLists());

		const params = new URLSearchParams(window.location.search);
		const requestToken = params.get("request_token");

		if (requestToken) {
			exchangeForAccessToken(requestToken)
				.then(() => {
					window.history.replaceState(
						{},
						document.title,
						window.location.pathname,
					);
					console.log("? TMDB user access token saved.");
				})
				.catch(console.error);
		}
	}, [dispatch]);

	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.altKey || e.ctrlKey || e.metaKey) return;
			const active = document.activeElement as HTMLElement | null;
			if (
				active &&
				(active.tagName === "INPUT" ||
					active.tagName === "TEXTAREA" ||
					active.isContentEditable)
			)
				return;

			if (e.key === "/") {
				e.preventDefault();
				const el = document.getElementById(
					"movie-search",
				) as HTMLInputElement | null;
				if (el) el.focus();
				return;
			}

			if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
				// change page in URL search params
				const params = new URLSearchParams(window.location.search);
				const page = parseInt(params.get("page") ?? "1", 10) || 1;
				let next = page;
				if (e.key === "ArrowLeft") next = Math.max(1, page - 1);
				if (e.key === "ArrowRight") next = page + 1;
				params.set("page", String(next));
				window.history.replaceState(
					{},
					document.title,
					`${window.location.pathname}?${params.toString()}`,
				);
				// dispatch navigation by reloading search params — rely on Home effect to pick up changes
			}
		}

		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, []);

	return (
		<>
			<ToastProvider>
				<Header />
				<main className="app-shell">
					<Suspense fallback={<LoadingState message="Loading page..." />}>
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/create-list" element={<CreateListPage />} />
							<Route path="/my-lists" element={<MyListsPage />} />
							<Route path="/lists/:id" element={<ListPage />} />
							<Route path="/edit-list/:id" element={<EditListPage />} />
							<Route path="*" element={<NotFound />} />
						</Routes>
					</Suspense>
				</main>
			</ToastProvider>
		</>
	);
}
