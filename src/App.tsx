import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreateListPage from "./pages/CreateListPage";
import MyListsPage from "./pages/MyList";
import ListPage from "./pages/ListPage";
import EditListPage from "./pages/EditListPage";
import { exchangeForAccessToken } from "./hooks/useAuth";
import { useAppDispatch } from "./store/hook";
import { fetchMovies } from "./store/MovieSlice";
import { fetchLists } from "./store/ListSlice";

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Fetch once on app load, stored in Redux for all pages to use
    dispatch(fetchMovies());
    dispatch(fetchLists());

    const params = new URLSearchParams(window.location.search);
    const requestToken = params.get("request_token");

    if (requestToken) {
      exchangeForAccessToken(requestToken)
        .then(() => {
          window.history.replaceState({}, document.title, window.location.pathname);
          console.log("✅ TMDB user access token saved.");
        })
        .catch(console.error);
    }
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create-list" element={<CreateListPage />} />
      <Route path="/my-lists" element={<MyListsPage />} />
      <Route path="/lists/:id" element={<ListPage />} />
      <Route path="/edit-list/:id" element={<EditListPage />} />
    </Routes>
  );
}