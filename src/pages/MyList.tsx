import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hook";
import type { RootState } from "../store/store";
import { deleteTMDBList } from "../api/tmdb";
import { fetchLists } from "../features/lists/listsSlice";
import LoadingState from "../components/LoadingState";
import EmptyState from "../components/EmptyState";

export default function MyListsPage() {
	const dispatch = useAppDispatch();
	const { data, loading, error } = useAppSelector(
		(state: RootState) => state.lists,
	);
	const navigate = useNavigate();

	const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
	const [deleting, setDeleting] = useState(false);
	const [deleteError, setDeleteError] = useState<string | null>(null);

	useEffect(() => {
		if (!data && !loading) {
			dispatch(fetchLists());
		}
	}, [data, loading, dispatch]);

	async function handleDelete() {
		if (!confirmDeleteId) return;
		try {
			setDeleting(true);
			setDeleteError(null);
			await deleteTMDBList(confirmDeleteId);
			setConfirmDeleteId(null);
			dispatch(fetchLists());
		} catch (err: any) {
			setDeleteError(err.message);
		} finally {
			setDeleting(false);
		}
	}

	if (loading) return <LoadingState message="Loading your lists..." />;
	if (error)
		return <EmptyState title="Unable to load lists" description={error} />;
	if (!data)
		return (
			<EmptyState
				title="No lists found"
				description="Create a list to get started."
			/>
		);

	return (
		<section className="page-panel">
			<div className="panel-header">
				<h1>Your Lists</h1>
				<p>Manage your TMDB lists and quickly view or edit each one.</p>
			</div>

			<div className="list-grid">
				{data.results.map((list) => (
					<article key={list.id} className="list-card">
						<div>
							<h3>{list.name}</h3>
							<p>{list.description || "No description provided."}</p>
							<p className="list-meta">
								{list.item_count} items • {list.iso_639_1.toUpperCase()}
							</p>
							{/* mini preview */}
							<div className="mini-preview">
								{(data as any).recentlyAdded?.[list.id] ? (
									((data as any).recentlyAdded[list.id] as any[]).map((m) => (
										<img
											key={m.id}
											src={
												m.poster_path
													? `https://image.tmdb.org/t/p/w92${m.poster_path}`
													: ""
											}
											alt={m.title}
											className="mini-poster"
										/>
									))
								) : list.poster_path ? (
									<img
										src={`https://image.tmdb.org/t/p/w92${list.poster_path}`}
										className="mini-poster"
										alt={list.name}
									/>
								) : null}
							</div>
						</div>
						<div className="list-actions">
							<button
								className="button button-secondary"
								onClick={() => navigate(`/lists/${list.id}`)}
							>
								View
							</button>
							<button
								className="button button-secondary"
								onClick={() => navigate(`/edit-list/${list.id}`)}
							>
								Edit
							</button>
							<button
								className="button button-danger"
								onClick={() => setConfirmDeleteId(list.id)}
							>
								Delete
							</button>
						</div>
					</article>
				))}
			</div>

			<button className="button button-secondary" onClick={() => navigate(-1)}>
				? Back to Home
			</button>

			{confirmDeleteId && (
				<div className="modal-backdrop">
					<div className="modal-panel">
						<h3>Delete List?</h3>
						<p>
							Are you sure you want to delete this list? This action cannot be
							undone.
						</p>
						{deleteError && <p className="alert alert-error">{deleteError}</p>}
						<div className="modal-actions">
							<button
								className="button button-danger"
								onClick={handleDelete}
								disabled={deleting}
							>
								{deleting ? "Deleting..." : "Yes, delete"}
							</button>
							<button
								className="button button-secondary"
								onClick={() => setConfirmDeleteId(null)}
								disabled={deleting}
							>
								Cancel
							</button>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}
