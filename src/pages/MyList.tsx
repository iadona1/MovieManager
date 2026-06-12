import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import { fetchLists } from "../store/ListSlice";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const SESSION_ID = import.meta.env.VITE_TMDB_SESSION_ID as string;

export default function MyListsPage() {
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((state) => state.lists);
  const navigate = useNavigate();

  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function handleDelete() {
    if (!confirmDeleteId) return;
    try {
      setDeleting(true);
      setDeleteError(null);
      const res = await fetch(
        `https://api.themoviedb.org/4/list/${confirmDeleteId}?api_key=${API_KEY}&session_id=${SESSION_ID}`,
        { method: "DELETE", headers: { "Content-Type": "application/json;charset=utf-8" } }
      );
      if (!res.ok) throw new Error("Failed to delete list");
      setConfirmDeleteId(null);
      dispatch(fetchLists());
    } catch (err: any) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <p>Loading your lists...</p>;
  if (error) return <p>{error}</p>;
  if (!data) return null;

  return (
    <div>
      <h1>Lists</h1>
      <p>Total Lists: {data.total_results}</p>

      <div style={{ display: "grid", gap: "16px" }}>
        {data.results.map((list) => (
          <div key={list.id} style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px" }}>
            <h3>{list.name}</h3>
            <p>{list.description}</p>
            <p>Language: {list.iso_639_1}</p>
            <p>Items: {list.item_count}</p>
            <button
              onClick={() => navigate(`/lists/${list.id}`)}
              style={{ marginTop: "8px", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
            >
              View List Details
            </button>
            <button
              onClick={() => navigate(`/edit-list/${list.id}`)}
              style={{ marginLeft: "8px", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
            >
              Change list details
            </button>
            <button
              onClick={() => setConfirmDeleteId(list.id)}
              style={{ marginLeft: "8px", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", color: "white", backgroundColor: "red" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/")}
        style={{ marginTop: "16px" }}
      >
        ← Back to Home
      </button>

      {confirmDeleteId && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)", display: "flex",
          alignItems: "center", justifyContent: "center", zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: "white", padding: "32px", borderRadius: "8px",
            maxWidth: "400px", width: "100%", textAlign: "center",
          }}>
            <h3>Delete List?</h3>
            <p>Are you sure you want to delete this list? All saved movies will be lost and this cannot be undone.</p>
            {deleteError && <p style={{ color: "red" }}>{deleteError}</p>}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "16px" }}>
              <button
                onClick={handleDelete}
                disabled={deleting}
                style={{ padding: "8px 20px", backgroundColor: "red", color: "white", borderRadius: "4px", cursor: "pointer" }}
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
              <button
                onClick={() => setConfirmDeleteId(null)}
                disabled={deleting}
                style={{ padding: "8px 20px", borderRadius: "4px", cursor: "pointer" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}