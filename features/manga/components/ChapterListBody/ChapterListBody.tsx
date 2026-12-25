"use client"

import { LoaderCircle } from "lucide-react"
import { useCallback } from "react"

import { List } from "@/components/ui/List/List"
import { useBookmarkView } from "@/features/bookmarks/hooks/useBookmarkView"
import { useBookmarksStore } from "@/features/bookmarks/store/bookmarks.store"
import { getChapterReadState } from "@/lib/chapters/getChapterReadState"
import { useChapterList } from "@/lib/chapters/hooks/useChapterList"

import type { ChapterListPage, ChapterSource, NormalizedChapter } from "@/lib/chapters/types"
import type { Manga } from "@/lib/supabase/type"
import { ChapterRow } from "../ChapterRow/ChapterRow"

interface ChapterListBodyProps {
	mangaId: string
	manga: Manga
	source: ChapterSource
	enabled: boolean
	order: "asc" | "desc"
	initial: ChapterListPage | null
}

export const ChapterListBody = ({
	mangaId,
	manga,
	source,
	enabled,
	order,
	initial,
}: ChapterListBodyProps) => {
	const { ready } = useBookmarkView(mangaId)
	const saveProgress = useBookmarksStore((s) => s.saveProgress)
	const clearProgress = useBookmarksStore((s) => s.clearProgress)
	const bookmark = useBookmarksStore((s) => s.getByExternalId(mangaId))
	const progressNumber = bookmark?.manga.reading_progress[0]?.chapter_number ?? null

	const { chapters, hasMore, loading, error, loadMore, sentinelRef } = useChapterList({
		mangaId,
		source,
		order,
		enabled,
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
				keyExtractor={(item) => item.id}
				className="mt-1 flex flex-col gap-0.5"
				renderItem={(item) => {
					const { isCurrent, isRead } = getChapterReadState(
						parseFloat(item.number),
						progressNumber,
					)
					return (
						<ChapterRow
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
