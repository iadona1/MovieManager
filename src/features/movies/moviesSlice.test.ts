import moviesReducer from "./moviesSlice";

describe("movies reducer append/cache behavior", () => {
	it("appends results when same query and page>1", () => {
		const initialState: any = {
			items: [{ id: 1, title: "A" }],
			loading: false,
			error: null,
			page: 1,
			totalPages: 1,
			totalResults: 1,
			lastQuery: "test",
			searchCache: {},
		};

		const action = {
			type: "movies/fetchSearchMovies/fulfilled",
			payload: {
				results: [{ id: 2, title: "B" }],
				page: 2,
				total_pages: 2,
				total_results: 2,
			},
			meta: { arg: { query: "test", page: 2 } },
		} as any;

		const next = moviesReducer(initialState, action);
		expect(next.items.length).toBe(2);
		expect(next.items[1].id).toBe(2);
		expect(next.page).toBe(2);
	});

	it("replaces results when new query", () => {
		const initialState: any = {
			items: [{ id: 1, title: "A" }],
			loading: false,
			error: null,
			page: 1,
			totalPages: 1,
			totalResults: 1,
			lastQuery: "old",
			searchCache: {},
		};

		const action = {
			type: "movies/fetchSearchMovies/fulfilled",
			payload: {
				results: [{ id: 3, title: "C" }],
				page: 1,
				total_pages: 1,
				total_results: 1,
			},
			meta: { arg: { query: "new", page: 1 } },
		} as any;

		const next = moviesReducer(initialState, action);
		expect(next.items.length).toBe(1);
		expect(next.items[0].id).toBe(3);
		expect(next.page).toBe(1);
		expect(next.lastQuery).toBe("new");
	});
});
