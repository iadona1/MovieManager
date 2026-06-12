import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import { createList } from "../store/ListSlice";

const CreateListPage: React.FC = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("en");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, newListId } = useAppSelector((state: { lists: any; }) => state.lists);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(createList({ name, description, language }));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Create New Movie List</h1>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="block">Name</label>
          <input
            className="border p-2 w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block">Description</label>
          <textarea
            className="border p-2 w-full"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label className="block">Language</label>
          <select
            className="border p-2 w-full"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ka">Georgian</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
            <option value="ja">Japanese</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create List"}
        </button>
      </form>

      {error && <p className="text-red-600">Error: {error}</p>}
      {newListId && <p className="text-green-600">List created! ID: {newListId}</p>}

      <button
        onClick={() => navigate("/")}
        style={{ marginTop: "16px" }}
      >
        ← Back to Home
      </button>
    </div>
  );
};

export default CreateListPage;