import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header className="app-header">
			<span className="sr-only">Press / to focus search</span>
			<button
				type="button"
				className="shortcut-pill"
				onClick={() => {
					const el = document.getElementById(
						"movie-search",
					) as HTMLInputElement | null;
					if (el) el.focus();
				}}
				title="Press / to focus search"
			>
				/
			</button>
			<div className="app-brand">
				<Link to="/" className="brand-title">
					Movie Explorer
				</Link>
			</div>

			<button
				type="button"
				className="mobile-nav-toggle"
				aria-expanded={menuOpen}
				onClick={() => setMenuOpen((current) => !current)}
			>
				{menuOpen ? "Close menu" : "Menu"}
			</button>

			<nav className={menuOpen ? "app-nav app-nav--open" : "app-nav"}>
				<NavLink
					to="/"
					className={({ isActive }) =>
						isActive ? "nav-link nav-link--active" : "nav-link"
					}
					onClick={() => setMenuOpen(false)}
				>
					Home
				</NavLink>
				<NavLink
					to="/create-list"
					className={({ isActive }) =>
						isActive ? "nav-link nav-link--active" : "nav-link"
					}
					onClick={() => setMenuOpen(false)}
				>
					Create List
				</NavLink>
				<NavLink
					to="/my-lists"
					className={({ isActive }) =>
						isActive ? "nav-link nav-link--active" : "nav-link"
					}
					onClick={() => setMenuOpen(false)}
				>
					My Lists
				</NavLink>
			</nav>
		</header>
	);
}
