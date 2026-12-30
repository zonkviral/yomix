"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import { Noise } from "@/components/ui/Noise/Noise"
import { useBookmarksStore } from "@/features/bookmarks/store/bookmarks.store"
import { useZoom } from "@/features/reader/hooks/useZoom"
import { useChapterList } from "@/lib/chapters/hooks/useChapterList"
import type { ChapterSource } from "@/lib/chapters/types"
import type { Bookmark } from "@/lib/supabase/type"
import { getChapterAssetsAction } from "../actions/get-chapter-pages.action"
import { BG_COLOR_MAP } from "../constants"
import { useLoadAroundCurrent } from "../hooks/useLoadAroundCurrent"
import { useReaderNavigation } from "../hooks/useReaderNavigation"
import { getNeighbors } from "../utils/get-neighbors"
import { BookCanvas } from "./BookCanvas/BookCanvas"
import type { BookCache } from "./BookCanvas/initConfig"
import {
	type ReaderBgColor,
	ReaderChaptersContext,
	ReaderConfigContext,
	type ReaderFilter,
	ReaderPlaybackContext,
	type ReadingMode,
} from "./ReaderContext"
import { ReaderControls } from "./ReaderControls/ReaderControls"
import { SingleReader } from "./SingleReader"
import { WebtoonReader } from "./WebtoonReader"

interface MangaReaderProps {
	mangaId: string
	bookmark: Bookmark | null
	source: ChapterSource
	initialChapterId: string
	initialPage?: number
	initialPages: string[]
	initialPagesThumbs: string[]
	mangaTitle: string
}

export const MangaReader = ({
	mangaId,
	bookmark,
	source,
	initialChapterId,
	initialPage = 0,
	initialPages,
	initialPagesThumbs,
	mangaTitle,
}: MangaReaderProps) => {
	const [pages, setPages] = useState(initialPages)
	const [pagesThumbs, setPagesThumbs] = useState(initialPagesThumbs)
	const [currentChapterId, setCurrentChapterId] = useState(initialChapterId)
	const [chapterLoading, setChapterLoading] = useState(false)
	const [chapterError, setChapterError] = useState<string | null>(null)

	const [readingMode, setReadingMode] = useState<ReadingMode>("single")
	const [filter, setFilter] = useState<ReaderFilter>("default")
	const [bgColor, setBgColor] = useState<ReaderBgColor>("default")

	const cacheRef = useRef<BookCache | null>(null)
	const requestIdRef = useRef(0)
	const CHAPTER_ORDER = "desc" as const

	const hydrateActiveBookmark = useBookmarksStore((s) => s.hydrateActiveBookmark)
	useEffect(() => {
		hydrateActiveBookmark(bookmark ?? null)
	}, [hydrateActiveBookmark, bookmark])

	const { chapters, hasMore, loading, error, loadMore, sentinelRef } = useChapterList({
		mangaId,
		source,
		order: CHAPTER_ORDER,
		enabled: true,
	})
	useLoadAroundCurrent(chapters, currentChapterId, { hasMore, loading, error, loadMore })

	const { prev: prevChapter, next: nextChapter } = useMemo(
		() => getNeighbors(chapters, currentChapterId, CHAPTER_ORDER),
		[chapters, currentChapterId, CHAPTER_ORDER],
	)

	const nav = useReaderNavigation(
		pages.length,
		readingMode,
		{
			onAtEnd: () => {
				if (nextChapter && !chapterLoading)
					queueMicrotask(() => switchChapter(nextChapter.id))
			},
			onAtStart: () => {
				if (prevChapter && !chapterLoading)
					queueMicrotask(() => switchChapter(prevChapter.id, "last"))
			},
		},
		Math.min(initialPage, Math.max(0, initialPages.length - 1)),
	)
	const navRef = useRef(nav)
	const zoom = useZoom()

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.defaultPrevented) return
			if (e.key === "ArrowRight") navRef.current.next()
			if (e.key === "ArrowLeft") navRef.current.prev()
		}
		window.addEventListener("keydown", onKey)
		return () => window.removeEventListener("keydown", onKey)
	}, [])

	useEffect(() => {
		navRef.current = nav
	}, [nav])

	const switchChapter = useCallback(
		async (chapterId: string, startAt: "first" | "last" = "first") => {
			const requestId = ++requestIdRef.current
			setChapterLoading(true)
			setChapterError(null)
			try {
				const data = await getChapterAssetsAction(mangaId, source, chapterId)
				if (requestId !== requestIdRef.current) return
				if (!data.ok) {
					setChapterError("Не удалось загрузить главу")
					return
				}

				setPages(data.pages)
				setPagesThumbs(data.thumbs)
				setCurrentChapterId(chapterId)
				cacheRef.current = null
				const pageToSet = startAt === "last" ? Math.max(0, data.pages.length - 1) : 0
				nav.setRawIndex(pageToSet)
				window.history.replaceState(
					null,
					"",
					`/manga/${mangaId}/chapter/${encodeURIComponent(chapterId)}?source=${source}`,
				)
			} catch {
				if (requestId === requestIdRef.current)
					setChapterError("Не удалось загрузить главу")
			} finally {
				if (requestId === requestIdRef.current) {
					setChapterLoading(false)
				}
			}
		},
		[mangaId, source, nav.setRawIndex],
	)

	const { pageIndex, setIndex, next, prev } = nav
	const chaptersValue = useMemo(
		() => ({
			chapters,
			hasMore,
			loading,
			error,
			loadMore,
			sentinelRef,
			prevChapter,
			nextChapter,
		}),
		[chapters, hasMore, loading, error, loadMore, sentinelRef, prevChapter, nextChapter],
	)
	const configValue = useMemo(
		() => ({
			mangaId,
			currentChapterId,
			switchChapter,
			mangaTitle,
			readingMode,
			setReadingMode,
			filter,
			setFilter,
			bgColor,
			setBgColor,
		}),
		[mangaId, currentChapterId, switchChapter, mangaTitle, readingMode, filter, bgColor],
	)

	const playbackValue = useMemo(
		() => ({
			pageIndex,
			setIndex,
			next,
			prev,
			totalPages: pages.length,
			pages,
			pagesThumbs,
			chapterLoading,
		}),
		[pageIndex, setIndex, next, prev, pages.length, pagesThumbs, chapterLoading, pages],
	)

	return (
		<ReaderConfigContext.Provider value={configValue}>
			<ReaderPlaybackContext.Provider value={playbackValue}>
				<ReaderChaptersContext.Provider value={chaptersValue}>
					<div ref={zoom.containerRef} className="fixed inset-0 flex flex-col">
						<ReaderControls />
						{/* biome-ignore lint/a11y/noStaticElementInteractions: Double-click is an optional zoom gesture on the reading canvas. */}
						<div
							onDoubleClick={zoom.onDoubleClick}
							style={{ ...zoom.style }}
							className="flex-1 overflow-hidden will-change-transform"
						>
							<div
								className="relative flex h-full w-full items-center justify-center"
								style={{
									backgroundColor: BG_COLOR_MAP[bgColor],
									transition: "background-color 0.3s",
								}}
							>
								<Noise opacity={0.04} />

								{chapterLoading && (
									<div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50">
										<div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
									</div>
								)}
								{chapterError && (
									<div
										role="alert"
										className="absolute inset-x-0 bottom-24 z-50 mx-auto w-fit rounded bg-rose-900 px-4 py-2 text-sm text-gray-100"
									>
										{chapterError}
									</div>
								)}

								{readingMode === "single" && <SingleReader pages={pages} />}
								{readingMode === "book" && (
									<BookCanvas
										key={`book-${pages[0]}`}
										pages={pages}
										currentIndex={nav.pageIndex}
										onFlip={nav.setIndex}
										cacheRef={cacheRef}
									/>
								)}
								{readingMode === "webtoon" && <WebtoonReader pages={pages} />}
							</div>
						</div>
					</div>
				</ReaderChaptersContext.Provider>
			</ReaderPlaybackContext.Provider>
		</ReaderConfigContext.Provider>
	)
}
