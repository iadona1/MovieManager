import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import type { RootState } from "../store/store";
import { createList } from "../features/lists/listsSlice";

const CreateListPage: React.FC = () => {
	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [language, setLanguage] = useState("en");
	const [submitted, setSubmitted] = useState(false);
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const { loading, error, newListId } = useAppSelector(
		(state: RootState) => state.lists,
	);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		setSubmitted(true);
		dispatch(createList({ name, description, language }));
	};

	useEffect(() => {
		if (submitted && newListId && !loading && !error) {
			navigate(`/lists/${newListId}`);
		}
	}, [submitted, newListId, loading, error, navigate]);

	return (
		<section className="page-panel">
			<div className="panel-header">
				<h1>Create a New Movie List</h1>
				<p>
					Use this form to create a custom TMDB list for your favorite movies.
				</p>
			</div>

			<form onSubmit={handleSubmit} className="form-grid">
				<label className="form-field">
					<span>Name</span>
					<input
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
						placeholder="My favorite action movies"
					/>
				</label>

				<label className="form-field">
					<span>Description</span>
					<textarea
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						placeholder="A short description for this list."
					/>
				</label>

				<label className="form-field">
					<span>Language</span>
					<select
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
				</label>

				<div className="form-actions">
					<button
						type="submit"
						className="button button-primary"
						disabled={loading}
					>
						{loading ? "Creating list..." : "Create list"}
					</button>
					<button
						type="button"
						className="button button-secondary"
						onClick={() => navigate(-1)}
					>
						Cancel
					</button>
				</div>
			</form>

			{error && <p className="alert alert-error">Error: {error}</p>}
			{newListId && (
				<p className="alert alert-success">
					List created!{" "}
					<span
						className="link"
						onClick={() => navigate(`/lists/${newListId}`)}
					>
						Go to list
					</span>
				</p>
			)}
		</section>
	);
};

export default CreateListPage;
