import { Link } from "react-router-dom";

export default function NotFound() {
	return (
		<section className="page-panel page-not-found">
			<div className="panel-header">
				<h1>404</h1>
				<p>Sorry, that page can’t be found.</p>
			</div>
			<p className="page-note">
				Use the buttons below to return home or explore your saved lists.
			</p>
			<div className="page-actions">
				<Link to="/" className="button button-primary">
					Go home
				</Link>
				<Link to="/my-lists" className="button button-secondary">
					My lists
				</Link>
			</div>
		</section>
	);
}
