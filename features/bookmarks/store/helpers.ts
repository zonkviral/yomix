import { Bookmark, Collection, Manga, ReadStatus } from "@/lib/supabase/type"

export const findByExternalId = (bookmarks: Bookmark[], externalId: string) =>
    bookmarks?.find((b) => b.manga.external_id === externalId)

export const filterByExternalId = (bookmarks: Bookmark[], externalId: string) =>
    bookmarks.filter((b) => b.manga.external_id !== externalId)

export const addToToggling = (set: Set<string>, id: string) => {
    const next = new Set(set)
    next.add(id)
    return next
}

export const removeFromToggling = (set: Set<string>, id: string) => {
    const next = new Set(set)
    next.delete(id)
    return next
}

export const isInCollectionHandler = (collection: Collection, externalId: string) =>
    collection.external_ids?.includes(externalId) ?? false

export const makeOptimisticBookmark = (
    manga: Manga,
    status: ReadStatus = "plan_to_read",
): Bookmark => {
    const now = new Date().toISOString()
    return {
        id: manga.external_id,
        read_status: status,
        score: undefined,
        created_at: now,
        updated_at: now,
        manga: { ...manga, reading_progress: [] },
    }
}
