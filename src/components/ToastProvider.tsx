import React, { createContext, useCallback, useContext, useState } from "react";

type Toast = {
	id: string;
	message: string;
	undoLabel?: string;
	onUndo?: () => void;
	duration?: number;
};

const ToastsContext = createContext<{
	push: (t: Omit<Toast, "id">) => string;
	remove: (id: string) => void;
}>({ push: () => "", remove: () => {} });

export const useToasts = () => useContext(ToastsContext);

export function ToastProvider({ children }: { children: React.ReactNode }) {
	const [toasts, setToasts] = useState<Toast[]>([]);

	const push = useCallback((t: Omit<Toast, "id">) => {
		const id = Math.random().toString(36).slice(2, 9);
		const toast: Toast = { id, ...t };
		setToasts((s) => [toast, ...s]);
		if (t.duration !== 0) {
			const dur = t.duration ?? 6000;
			setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), dur);
		}
		return id;
	}, []);

	const remove = useCallback(
		(id: string) => setToasts((s) => s.filter((t) => t.id !== id)),
		[],
	);

	return (
		<ToastsContext.Provider value={{ push, remove }}>
			{children}
			<div aria-live="polite" className="toasts-root">
				{toasts.map((t) => (
					<div className="toast" key={t.id} role="status">
						<div className="toast-message">{t.message}</div>
						{t.onUndo && (
							<button
								className="button button-secondary"
								onClick={() => {
									t.onUndo && t.onUndo();
									remove(t.id);
								}}
							>
								{t.undoLabel ?? "Undo"}
							</button>
						)}
					</div>
				))}
			</div>
		</ToastsContext.Provider>
	);
}

export default ToastProvider;
