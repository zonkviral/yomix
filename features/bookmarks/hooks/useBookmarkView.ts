import { useEffect, useState } from "react"
import { useBookmarksStore } from "../store/bookmarks.store"
import { Bookmark } from "@/lib/supabase/type"

export const useBookmarkView = (externalId: string, initial?: Bookmark | null | undefined) => {
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    const fromStore = useBookmarksStore((s) => s.getByExternalId(externalId))
    const hydrated = useBookmarksStore((s) => s.hydrateActiveBookmark)

    const ready = mounted && hydrated

    return { ready, bookmark: ready ? fromStore : (initial ?? undefined) }
}
