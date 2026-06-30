export default function EmptyState({
	title,
	description,
	children,
}: {
	title: string;
	description: string;
	children?: React.ReactNode;
}) {
	return (
		<div className="empty-state">
			<h2>{title}</h2>
			<p>{description}</p>
			{children}
		</div>
	);
}
