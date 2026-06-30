import listsReducer, {
	addMovieToListOptimistic,
	removeMovieFromListOptimistic,
	addRecentlyPreview,
	removeRecentlyPreview,
} from "./listsSlice";

describe("listsSlice optimistic reducers", () => {
	const initialState: any = {
		data: {
			results: [
				{
					id: 1,
					name: "Foo",
					item_count: 2,
					poster_path: null,
					iso_639_1: "en",
				},
			],
		},
		loading: false,
		error: null,
		newListId: null,
	};

	it("increments item_count on addMovieToListOptimistic", () => {
		const next = listsReducer(
			initialState,
			addMovieToListOptimistic({
				listId: 1,
				movie: { id: 99, poster_path: "/p.jpg" },
			}),
		);
		expect(next.data.results[0].item_count).toBe(3);
		expect(next.data.recentlyAdded).toBeUndefined();
	});

	it("adds recently preview entry", () => {
		const next = listsReducer(
			initialState,
			addRecentlyPreview({
				listId: 1,
				movie: { id: 99, poster_path: "/p.jpg" },
			}),
		);
		expect(next.data.recentlyAdded[1].length).toBe(1);
		expect(next.data.recentlyAdded[1][0].id).toBe(99);
	});

	it("removes preview entry", () => {
		const stateWithPreview: any = {
			...initialState,
			data: { ...initialState.data, recentlyAdded: { 1: [{ id: 99 }] } },
		};
		const next = listsReducer(
			stateWithPreview,
			removeRecentlyPreview({ listId: 1, movieId: 99 }),
		);
		expect(next.data.recentlyAdded[1].length).toBe(0);
	});

	it("decrements item_count on removeMovieFromListOptimistic", () => {
		const next = listsReducer(
			initialState,
			removeMovieFromListOptimistic({ listId: 1, movieId: 99 }),
		);
		expect(next.data.results[0].item_count).toBe(1);
	});
});
