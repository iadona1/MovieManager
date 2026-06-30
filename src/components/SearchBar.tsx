interface SearchBarProps {
	query: string;
	onChange: (value: string) => void;
	placeholder?: string;
	autoFocus?: boolean;
	highlight?: boolean;
	loading?: boolean;
}

export default function SearchBar({
	query,
	onChange,
	placeholder = "Search popular movies...",
	autoFocus = false,
	highlight = false,
	loading = false,
}: SearchBarProps) {
	return (
		<div
			className={highlight ? "search-bar search-bar--highlight" : "search-bar"}
		>
			<label htmlFor="movie-search" className="search-label">
				Search movies
			</label>
			<div className="search-field">
				<input
					id="movie-search"
					className="search-input"
					type="search"
					value={query}
					onChange={(event) => onChange(event.target.value)}
					placeholder={placeholder}
					aria-label="Search popular movies"
					autoFocus={autoFocus}
				/>

				{loading && <div className="search-spinner" aria-hidden="true" />}

				{query && (
					<button
						type="button"
						className="search-clear"
						onClick={() => onChange("")}
						aria-label="Clear search"
					>
						×
					</button>
				)}
			</div>
		</div>
	);
}
