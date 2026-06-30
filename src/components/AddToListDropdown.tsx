import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { addMovieToList } from "../api/tmdb";
import { useAppDispatch } from "../store/hook";
import {
	addMovieOptimistic,
	removeMovieOptimistic,
} from "../features/lists/listMoviesSlice";
import {
	addMovieToListOptimistic,
	removeMovieFromListOptimistic,
	addRecentlyPreview,
	removeRecentlyPreview,
} from "../features/lists/listsSlice";
import { useToasts } from "./ToastProvider";
import type { ListResult } from "../types/listresult";

interface Props {
	movieId: number;
	movie?: any;
	lists: ListResult | null;
}

function useOutsideClick(
	ref: MutableRefObject<HTMLDivElement | null>,
	onClose: () => void,
) {
	useEffect(() => {
		function handleClick(event: MouseEvent) {
			if (ref.current && !ref.current.contains(event.target as Node)) {
				onClose();
			}
		}

		document.addEventListener("mousedown", handleClick);
		return () => document.removeEventListener("mousedown", handleClick);
	}, [ref, onClose]);
}

export default function AddToListDropdown({ movieId, movie, lists }: Props) {
	const dispatch = useAppDispatch();
	const [isOpen, setIsOpen] = useState(false);
	const [isSaving, setIsSaving] = useState(false);
	const [message, setMessage] = useState<string | null>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);
	const { push } = useToasts();

	useOutsideClick(wrapperRef, () => setIsOpen(false));

	if (!lists) return null;

	const handleAdd = async (listId: number, listName: string) => {
		// optimistic UI: show success immediately, roll back on failure
		setIsSaving(true);
		setMessage(`Adding to ${listName}...`);

		// optimistic update to currently viewed list detail
		if (movie) {
			dispatch(addMovieOptimistic({ listId, movie }));
		}
		// optimistic update to lists summary (counts/poster)
		if (movie) {
			dispatch(addMovieToListOptimistic({ listId, movie }));
		}
		if (movie) {
			dispatch(addRecentlyPreview({ listId, movie }));
		}

		try {
			setMessage(`Added to ${listName}`);
			const result = await addMovieToList(listId, movieId);

			if (!result.success) {
				// rollback optimistic state
				dispatch(removeMovieOptimistic({ listId, movieId }));
				dispatch(removeMovieFromListOptimistic({ listId, movieId }));
				dispatch(removeRecentlyPreview({ listId, movieId }));
				setMessage(result.status_message || "Unable to add movie.");
			}
			// show undo toast that allows removing the optimistic add within 6s
			push({
				message: `Added "${movie?.title ?? ""}" to ${listName}`,
				undoLabel: "Undo",
				duration: 6000,
				onUndo: () => {
					dispatch(removeMovieOptimistic({ listId, movieId }));
					dispatch(removeMovieFromListOptimistic({ listId, movieId }));
					dispatch(removeRecentlyPreview({ listId, movieId }));
				},
			});
		} catch (error) {
			console.error(error);
			// rollback optimistic state
			dispatch(removeMovieOptimistic({ listId, movieId }));
			dispatch(removeMovieFromListOptimistic({ listId, movieId }));
			dispatch(removeRecentlyPreview({ listId, movieId }));
			setMessage("Failed to add movie. Please try again.");
		} finally {
			setIsSaving(false);
			setIsOpen(false);
		}
	};

	return (
		<div className="dropdown-wrapper" ref={wrapperRef}>
			<button
				type="button"
				className="button button-secondary dropdown-toggle"
				onClick={() => setIsOpen((state) => !state)}
			>
				Add to list
			</button>

			{isOpen && (
				<div className="dropdown-menu">
					{lists.results.map((list) => (
						<button
							key={list.id}
							type="button"
							className="dropdown-item"
							onClick={() => handleAdd(list.id, list.name)}
							disabled={isSaving}
						>
							{list.name}
						</button>
					))}
				</div>
			)}

			{message && <p className="dropdown-message">{message}</p>}
		</div>
	);
}
