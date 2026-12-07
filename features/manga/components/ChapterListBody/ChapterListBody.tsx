"use client"

import { useCallback } from "react"

import { LoaderCircle } from "lucide-react"

import { List } from "@/components/ui/List/List"

import { useBookmarksStore } from "@/features/bookmarks/store/bookmarks.store"

import { getChapterReadState } from "@/lib/chapters/getChapterReadState"
import { useChapterPages } from "@/lib/chapters/hooks/useChapterPage"
import type { ChapterPage, ChapterSource, NormalizedChapter } from "@/lib/chapters/types"
import type { Manga } from "@/lib/supabase/type"

import { ChapterRow } from "../ChapterRow/ChapterRow"
import { useBookmarkView } from "@/features/bookmarks/hooks/useBookmarkView"

interface ChapterListBodyProps {
    mangaId: string
    manga: Manga
    source: ChapterSource
    externalId: string | null
    order: "asc" | "desc"
    initial: ChapterPage | null
}

export const ChapterListBody = ({
    mangaId,
    manga,
    source,
    externalId,
    order,
    initial,
}: ChapterListBodyProps) => {
    const { ready } = useBookmarkView(mangaId)
    const saveProgress = useBookmarksStore((s) => s.saveProgress)
    const clearProgress = useBookmarksStore((s) => s.clearProgress)
    const bookmark = useBookmarksStore((s) => s.getByExternalId(mangaId))
    const progressNumber = bookmark?.manga.reading_progress[0]?.chapter_number ?? null

    const { chapters, hasMore, loading, error, loadMore, sentinelRef } = useChapterPages({
        source,
        externalId,
        order,
        initial,
    })

    const onMark = useCallback(
        (chapter: NormalizedChapter, isCurrent: boolean) => {
            if (isCurrent) {
                clearProgress(mangaId)
                return
            }
            const n = parseFloat(chapter.number)
            if (!Number.isFinite(n)) return
            saveProgress(mangaId, chapter.id, n, 1, chapter.source, manga)
        },
        [saveProgress, clearProgress, mangaId, manga],
    )

    return (
        <>
            <List
                items={chapters}
                className="mt-1 flex flex-col gap-0.5"
                renderItem={(item) => {
                    const { isCurrent, isRead } = getChapterReadState(
                        parseFloat(item.number),
                        progressNumber,
                    )
                    return (
                        <ChapterRow
                            key={item.id}
                            chapter={item}
                            mangaId={mangaId}
                            state={isCurrent ? "current" : isRead ? "read" : "unread"}
                            onMark={onMark}
                            ready={!!ready}
                        />
                    )
                }}
            />
            {hasMore && <div ref={sentinelRef} aria-hidden className="h-px" />}

            {loading && <LoaderCircle className="mx-auto my-3 w-5 animate-spin text-neutral-500" />}

            {error && (
                <div className="my-3 flex flex-col items-center gap-2 text-sm text-gray-400">
                    <span>Не удалось загрузить главы</span>
                    <button
                        type="button"
                        onClick={loadMore}
                        className="rounded bg-rose-900 px-3 py-1.5 text-gray-100 transition hover:bg-rose-800"
                    >
                        Повторить
                    </button>
                </div>
            )}

            {!loading && !error && !hasMore && chapters.length === 0 && (
                <p className="my-3 text-center text-sm text-gray-400">Глав пока нет</p>
            )}
        </>
    )
}
