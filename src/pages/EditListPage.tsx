import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import type { RootState } from "../store/store";
import { fetchLists } from "../features/lists/listsSlice";
import { getListDetails } from "../api/tmdb";
import { updateList } from "../features/lists/useUpdateList";

export default function EditListPage() {
	const { id } = useParams();
	const listId = Number(id);
	const navigate = useNavigate();
	const dispatch = useAppDispatch();
	const { data } = useAppSelector((state: RootState) => state.lists);

	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [language, setLanguage] = useState("en");
	const [loading, setLoading] = useState(false);
	const [fetching, setFetching] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState(false);

	useEffect(() => {
		const existingList = data?.results.find((l) => l.id === listId);
		if (existingList) {
			setName(existingList.name);
			setDescription(existingList.description ?? "");
			setLanguage(existingList.iso_639_1 ?? "en");
			setFetching(false);
			return;
		}

		async function fetchDetails() {
			try {
				const fetchedData = await getListDetails(listId);
				setName(fetchedData.name);
				setDescription(fetchedData.description ?? "");
				setLanguage(fetchedData.iso_639_1 ?? "en");
			} catch (err: any) {
				setError(err.message || "Unable to load list details.");
			} finally {
				setFetching(false);
			}
		}

		fetchDetails();
	}, [data, listId]);

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		try {
			setLoading(true);
			setError(null);
			setSuccess(false);
			await updateList({ listId, name, description, iso_639_1: language });
			setSuccess(true);
			dispatch(fetchLists());
		} catch (err: any) {
			setError(err.message || "Failed to update list.");
		} finally {
			setLoading(false);
		}
	}

	if (fetching)
		return (
			<div className="page-panel">
				<p>Loading list details...</p>
			</div>
		);

	return (
		<section className="page-panel">
			<div className="panel-header">
				<h1>Edit List</h1>
				<p>Update the list metadata and save changes to TMDB.</p>
			</div>

			<form onSubmit={handleSubmit} className="form-grid">
				<label className="form-field">
					<span>List Name</span>
					<input
						type="text"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
					/>
				</label>

				<label className="form-field">
					<span>Description</span>
					<textarea
						value={description}
						onChange={(e) => setDescription(e.target.value)}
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
						{loading ? "Saving..." : "Save changes"}
					</button>
					<button
						type="button"
						className="button button-secondary"
						onClick={() => navigate(-1)}
					>
						Back
					</button>
				</div>
			</form>

			{success && (
				<p className="alert alert-success">Changes saved successfully.</p>
			)}
			{error && <p className="alert alert-error">{error}</p>}
		</section>
	);
}
