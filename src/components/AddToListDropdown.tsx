import { useState } from "react";
import { addMovieToTMDBList } from "../utils/AddMovieToTMDBList";
import type { ListResult } from "../types/listresult";

interface Props {
  movieId: number;
  lists: ListResult | null;
}

export default function AddToListDropdown({ movieId, lists }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  if (!lists) return null;

  const handleAdd = async (listId: number, listName: string) => {
    try {
      const result = await addMovieToTMDBList(listId, movieId);

      if (result.success) {
        alert(`Added to ${listName}`);
      } else {
        alert(result.status_message);
      }

      setIsOpen(false);
    } catch (error) {
      console.error(error);
      alert("Failed to add movie");
    }
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button onClick={() => setIsOpen(!isOpen)}>
        Add to List ▼
      </button>

      {isOpen && (
        <div
          style={{
            position: "absolute",
            background: "white",
            border: "1px solid #ccc",
            padding: "5px",
            zIndex: 10,
          }}
        >
          {lists.results.map((list) => (
            <div key={list.id}>
              <button
                style={{ display: "block", width: "100%" }}
                onClick={() => handleAdd(list.id, list.name)}
              >
                {list.name}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}