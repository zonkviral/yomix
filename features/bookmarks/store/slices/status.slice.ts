import { updateReadStatus } from "../../actions/update-status.action"
import { addLocalBookmark, updateLocalReadStatus } from "../../services/local-storage"

import { makeOptimisticBookmark } from "../helpers"

import { Bookmark, Manga, ReadStatus } from "@/lib/supabase/type"
import { StoreSet, StoreGet } from "../types"

const patchStatus = (bookmark: Bookmark, externalId: string, status: ReadStatus): Bookmark =>
    bookmark.manga.external_id === externalId
        ? { ...bookmark, read_status: status, updated_at: new Date().toISOString() }
        : bookmark

export const createStatusSlice = (set: StoreSet, get: StoreGet) => ({
    updateStatus: async (externalId: string, status: ReadStatus, manga?: Manga) => {
        const { bookmarks, continueReading, activeBookmark, statusCounts, isGuest } = get()
        const previous = { bookmarks, continueReading, activeBookmark, statusCounts }

        const existing = [
            ...continueReading,
            ...bookmarks,
            ...(activeBookmark ? [activeBookmark] : []),
        ].find((b) => b.manga.external_id === externalId)
        if (existing?.read_status === status) return
        if (!existing && !manga) return

        const oldStatus = existing?.read_status
        const created = !existing && manga ? makeOptimisticBookmark(manga, status) : null

        set((s) => ({
            bookmarks: created
                ? [created, ...s.bookmarks]
                : s.bookmarks.map((b) => patchStatus(b, externalId, status)),
            continueReading: s.continueReading.map((b) => patchStatus(b, externalId, status)),
            activeBookmark:
                created ??
                (s.activeBookmark ? patchStatus(s.activeBookmark, externalId, status) : null),
            statusCounts: {
                ...s.statusCounts,
                ...(oldStatus
                    ? { [oldStatus]: Math.max(0, (s.statusCounts[oldStatus] ?? 0) - 1) }
                    : {}),
                [status]: (s.statusCounts[status] ?? 0) + 1,
            },
        }))

        if (isGuest) {
            if (created && manga) addLocalBookmark(manga)
            updateLocalReadStatus(externalId, status)
            return
        }

        const result = await updateReadStatus(externalId, status)
        if (result.error) {
            console.error("updateStatus failed:", result.error)
            set(previous)
            return
        }
        get().mutateBookmarks?.()
    },
})
