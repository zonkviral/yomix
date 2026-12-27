"use client"

import { Bookmark, Eye, EyeOff, LoaderCircle } from "lucide-react"
import { useCallback, useEffect, useRef } from "react"
import { List } from "@/components/ui/List/List"
import { useBookmarksStore } from "@/features/bookmarks/store/bookmarks.store"
import { findByExternalId } from "@/features/bookmarks/store/helpers"
import type { NormalizedChapter } from "@/lib/chapters/types"
import { useReaderChapters, useReaderConfig, useReaderPlayback } from "../ReaderContext"
import { useReaderUI } from "./ReaderUIContext"

export const ChapterSidebar = () => {
	const { saveProgress, bookmarks } = useBookmarksStore()

	const { currentChapterId, switchChapter, mangaId } = useReaderConfig()
	const { chapters, hasMore, loading, error, loadMore, sentinelRef } = useReaderChapters()
	const { chapterLoading, pageIndex } = useReaderPlayback()

	const { sidebarOpen } = useReaderUI()
	const activeRef = useRef<HTMLButtonElement>(null)
	const isRead = findByExternalId(bookmarks, mangaId)

	useEffect(() => {
		if (!sidebarOpen) return

		const timer = setTimeout(() => {
			activeRef.current?.scrollIntoView({
				block: "center",
				behavior: "smooth",
			})
		}, 350)

		return () => clearTimeout(timer)
	}, [sidebarOpen])

	const renderChapterItem = useCallback(
		(data: NormalizedChapter) => {
			const isActive = data.id === currentChapterId
			const chapterNumber = parseFloat(data.number)
			const progressChapterNumber = isRead?.manga.reading_progress[0]?.chapter_number ?? 0

			return (
				<div
					className={`flex px-1 py-1.5 hover:bg-neutral-800 hover:text-white ${isActive ? "bg-neutral-800 text-white" : ""}`}
				>
					<button
						type="button"
						// onClick={() =>
						// 	saveProgress(mangaId, data.id!, chapterNumber, isActive ? pageIndex : 1)
						// }
					>
						{isRead?.manga.reading_progress[0]?.chapter_id === data.id ? (
							<Bookmark className="mx-2 w-4 fill-rose-700 stroke-0" />
						) : isRead && progressChapterNumber > chapterNumber ? (
							<Eye className="mx-2 w-4 text-neutral-700 hover:text-neutral-200" />
						) : (
							<EyeOff className="mx-2 w-4 text-neutral-400 hover:text-neutral-200" />
						)}
					</button>
					<button
						ref={isActive ? activeRef : null}
						type="button"
						disabled={chapterLoading}
						onClick={() => switchChapter(data.id)}
						className="flex w-full p-1 text-left text-sm text-white/60 transition-colors duration-150 hover:underline disabled:opacity-50"
					>
						{`${data.volume ? `Том ${data.volume} - ` : ""}Глава ${data.number}`}
					</button>
				</div>
			)
		},
		[currentChapterId, isRead, switchChapter, chapterLoading],
	)

	return (
		<div
			className={`absolute top-(--reader-top-h) bottom-(--reader-bottom-h) z-3 w-fit [scrollbar-width:none] overflow-y-auto bg-primary shadow-[4px_0px_2px_-2px_black] transition-transform duration-300 ease-in-out [&::-webkit-scrollbar]:hidden ${
				sidebarOpen ? "translate-x-0" : "-translate-x-full"
			}`}
		>
			<List
				className="py-1"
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
