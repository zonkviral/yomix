import { clearProgress as clearProgressAction } from "../../actions/clear-progress.action"
import { saveProgress as saveProgressAction } from "../../actions/save-progress.action"

import {
    addLocalBookmark,
    clearLocalReadingProgress,
    updateLocalReadingProgress,
} from "../../services/local-storage"

import { filterByExternalId, makeOptimisticBookmark } from "../helpers"

import { ChapterSource } from "@/lib/chapters/types"
import type { Bookmark, Manga, ReadingProgress } from "@/lib/supabase/type"

import { BookmarksStore, StoreSet } from "../types"

const patchProgress = (
    bookmark: Bookmark,
    externalMangaId: string,
    progress: ReadingProgress,
): Bookmark =>
    bookmark.manga.external_id === externalMangaId
        ? { ...bookmark, manga: { ...bookmark.manga, reading_progress: [progress] } }
        : bookmark

export const createProgressSlice = (set: StoreSet, get: () => BookmarksStore) => {
    const saveTimers = new Map<string, ReturnType<typeof setTimeout>>()

    return {
        saveProgress: async (
            externalMangaId: string,
            chapterId: string,
            chapterNumber: number,
            pageNumber: number,
            source: ChapterSource,
            manga?: Manga,
        ) => {
            const { bookmarks, continueReading, activeBookmark, isGuest } = get()
            const previous = { bookmarks, continueReading, activeBookmark }

            const progress: ReadingProgress = {
                chapter_id: chapterId,
                chapter_number: chapterNumber,
                page_number: pageNumber,
                source,
            }

            const created =
                manga && !get().isBookmarked(externalMangaId) ? makeOptimisticBookmark(manga) : null
            const patch = (b: Bookmark) => patchProgress(b, externalMangaId, progress)

            set((s) => ({
                bookmarks: created ? [patch(created), ...s.bookmarks] : s.bookmarks.map(patch),
                continueReading: s.continueReading.map(patch),
                activeBookmark: created
                    ? patch(created)
                    : s.activeBookmark
                      ? patch(s.activeBookmark)
                      : null,
            }))

            if (isGuest) {
                if (created && manga) addLocalBookmark(manga)
                updateLocalReadingProgress(
                    externalMangaId,
                    chapterId,
                    chapterNumber,
                    pageNumber,
                    source,
                )
                return
            }

            clearTimeout(saveTimers.get(externalMangaId))

            const send = async () => {
                saveTimers.delete(externalMangaId)
                const result = await saveProgressAction({
                    externalId: externalMangaId,
                    chapterId,
                    chapterNumber,
                    pageNumber,
                    source,
                    markRead: !!manga,
                })
                if (result.error) {
                    console.error("Failed to save progress:", result.error)
                    set(previous)
                }
            }

            if (manga) {
                await send()
                return
            }
            saveTimers.set(externalMangaId, setTimeout(send, 800))
        },
        clearProgress: async (externalId: string) => {
            const { bookmarks, continueReading, activeBookmark, isGuest } = get()
            const previous = { bookmarks, continueReading, activeBookmark }

            clearTimeout(saveTimers.get(externalId))
            saveTimers.delete(externalId)

            const clear = (b: Bookmark): Bookmark =>
                b.manga.external_id === externalId
                    ? { ...b, manga: { ...b.manga, reading_progress: [] } }
                    : b

            set((s) => ({
                bookmarks: s.bookmarks.map(clear),
                continueReading: filterByExternalId(s.continueReading, externalId),
                activeBookmark: s.activeBookmark ? clear(s.activeBookmark) : null,
            }))

            if (isGuest) {
                clearLocalReadingProgress(externalId)
                return
            }

            const result = await clearProgressAction(externalId)
            if (result.error) {
                console.error("Failed to clear progress:", result.error)
                set(previous)
            }
        },
    }
}
