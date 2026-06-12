import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import { fetchLists } from "../store/ListSlice";
import { updateList } from "../hooks/useUpdateList";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const SESSION_ID = import.meta.env.VITE_TMDB_SESSION_ID as string;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL as string;

export default function EditListPage() {
  const { id } = useParams();
  const listId = Number(id);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data } = useAppSelector((state: { lists: any; }) => state.lists);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Use Redux state if available, otherwise fetch
    const existingList = data?.results.find((l: { id: number; }) => l.id === listId);
    if (existingList) {
      setName(existingList.name);
      setDescription(existingList.description ?? "");
      setLanguage(existingList.iso_639_1 ?? "en");
      setFetching(false);
    } else {
      async function fetchDetails() {
        try {
          const res = await fetch(
            `${BASE_URL}/list/${listId}?api_key=${API_KEY}&session_id=${SESSION_ID}`
          );
          if (!res.ok) throw new Error("Failed to fetch list details");
          const fetchedData = await res.json();
          setName(fetchedData.name);
          setDescription(fetchedData.description ?? "");
          setLanguage(fetchedData.iso_639_1 ?? "en");
        } catch (err: any) {
          setError(err.message);
        } finally {
          setFetching(false);
        }
      }
      fetchDetails();
    }
  }, [listId, data]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      await updateList({ listId, name, description, iso_639_1: language });
      setSuccess(true);
      dispatch(fetchLists()); // refresh Redux state after update
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (fetching) return <p>Loading list details...</p>;

  return (
    <div>
      <h2>Edit List</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>List Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div>
          <label>Language</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="en">English</option>
            <option value="ka">Georgian</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
            <option value="ja">Japanese</option>
          </select>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Save Changes"}
        </button>
        {success && <p style={{ color: "green" }}>Changes saved successfully!</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

      <button onClick={() => navigate("/my-lists")} style={{ marginTop: "16px" }}>
        ← Back to My Lists
      </button>
    </div>
  );
}