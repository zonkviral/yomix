import { useEffect, useState } from "react"
import type { Bookmark } from "@/lib/supabase/type"
import { useBookmarksStore } from "../store/bookmarks.store"

export const useBookmarkView = (externalId: string, initial?: Bookmark | null | undefined) => {
	const [mounted, setMounted] = useState(false)
	useEffect(() => setMounted(true), [])

	const fromStore = useBookmarksStore((s) => s.getByExternalId(externalId))
	const hydrated = useBookmarksStore((s) => s.hydrateActiveBookmark)

	const ready = mounted && hydrated

	return { ready, bookmark: ready ? fromStore : (initial ?? undefined) }
}
