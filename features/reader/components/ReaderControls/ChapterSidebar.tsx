"use client"

import { LoaderCircle } from "lucide-react"
import { useCallback } from "react"
import { List } from "@/components/ui/List/List"
import { useBookmarksStore } from "@/features/bookmarks/store/bookmarks.store"
import { findByExternalId } from "@/features/bookmarks/store/helpers"
import type { NormalizedChapter } from "@/lib/chapters/types"
import { useReaderChapters, useReaderConfig, useReaderPlayback } from "../ReaderContext"
import { ChapterSidebarRow, type SidebarChapterState } from "./ChapterSidebarRow"
import { useReaderUI } from "./ReaderUIContext"

export const ChapterSidebar = () => {
	const { bookmarks } = useBookmarksStore()

	const { currentChapterId, switchChapter, mangaId } = useReaderConfig()
	const { chapters, hasMore, loading, error, loadMore, sentinelRef } = useReaderChapters()
	const { chapterLoading } = useReaderPlayback()
	const { sidebarOpen } = useReaderUI()

	const bookmark = findByExternalId(bookmarks, mangaId)
	const hasBookmark = bookmark != null
	const progress = bookmark?.manga.reading_progress[0]
	const progressChapterId = progress?.chapter_id
	const progressNumber = progress?.chapter_number ?? 0

	const centerRow = useCallback((el: HTMLElement | null) => {
		const row = el?.closest("li")
		const container = row?.offsetParent
		if (!row || !(container instanceof HTMLElement)) return
		container.scrollTop = row.offsetTop - (container.clientHeight - row.offsetHeight) / 2
	}, [])

	const renderChapterItem = useCallback(
		(chapter: NormalizedChapter) => {
			const isActive = chapter.id === currentChapterId
			let state: SidebarChapterState = "unread"
			if (progressChapterId === chapter.id) state = "current"
			else if (hasBookmark && progressNumber > parseFloat(chapter.number)) state = "read"

			return (
				<ChapterSidebarRow
					id={chapter.id}
					label={`${chapter.volume ? `Том ${chapter.volume} - ` : ""}Глава ${chapter.number}`}
					state={state}
					isActive={isActive}
					disabled={chapterLoading}
					onSelect={switchChapter}
					centerRef={isActive ? centerRow : undefined}
				/>
			)
		},
		[
			currentChapterId,
			chapterLoading,
			switchChapter,
			centerRow,
			hasBookmark,
			progressChapterId,
			progressNumber,
		],
	)

	return (
		<div
			className={`absolute top-(--reader-top-h) bottom-(--reader-bottom-h) z-3 w-fit scrollbar-none overflow-y-auto bg-primary shadow-[4px_0px_2px_-2px_black] transition-transform duration-300 ease-in-out [&::-webkit-scrollbar]:hidden ${
				sidebarOpen ? "translate-x-0" : "-translate-x-full"
			}`}
		>
			<List
				className="py-1"
				listClassName="[content-visibility:auto] [contain-intrinsic-size:auto_40px]"
				items={chapters}
				keyExtractor={(chapter) => chapter.id}
				renderItem={renderChapterItem}
			/>
			{hasMore && <div ref={sentinelRef} aria-hidden className="h-px" />}
			{loading && <LoaderCircle className="mx-auto my-3 w-5 animate-spin text-neutral-500" />}
			{error && (
				<button
					type="button"
					onClick={loadMore}
					className="mx-auto my-3 block rounded bg-rose-900 px-3 py-1.5 text-sm text-gray-100 transition hover:bg-rose-800"
				>
					Повторить
				</button>
			)}
		</div>
	)
}
