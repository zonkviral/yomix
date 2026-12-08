import { create } from "zustand"
import { findByExternalId } from "./helpers"
import { collectionSlice } from "./slices/collection.slice"
import { createInitSlice } from "./slices/init.slice"
import { createProgressSlice } from "./slices/progress.slice"
import { createRemoveSlice } from "./slices/remove.slice"
import { createStatusSlice } from "./slices/status.slice"
import { createToggleSlice } from "./slices/toggle.slice"
import type { BookmarksStore } from "./types"

export const useBookmarksStore = create<BookmarksStore>((set, get) => ({
	bookmarks: [],
	activeBookmark: null,
	collections: [],
	continueReading: [],
	recentlyAdded: [],
	statusCounts: {},
	mutateBookmarks: null,
	hydrateActiveBookmark: (bookmark) => set({ activeBookmark: bookmark }),
	setMutateBookmarks: (fn) => set({ mutateBookmarks: fn }),
	stats: null,
	isGuest: false,
	toggling: new Set(),

	isBookmarked: (externalId) => {
		const { bookmarks, activeBookmark } = get()
		return (
			!!findByExternalId(bookmarks, externalId) ||
			activeBookmark?.manga.external_id === externalId
		)
	},
	getByExternalId: (externalId) => {
		const { bookmarks, activeBookmark } = get()
		return (
			findByExternalId(bookmarks, externalId) ??
			(activeBookmark?.manga.external_id === externalId ? activeBookmark : undefined)
		)
	},

	...createInitSlice(set),
	...createToggleSlice(set, get),
	...createStatusSlice(set, get),
	...createRemoveSlice(set, get),
	...createProgressSlice(set, get),
	...collectionSlice(set, get),
}))
