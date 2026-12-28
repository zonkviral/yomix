"use client"

import { createContext, type RefObject, useContext } from "react"
import type { NormalizedChapter } from "@/lib/chapters/types"

export type ReadingMode = "single" | "book" | "webtoon"
export type ReaderFilter = "default" | "warm" | "invert" | "brightness"
export type ReaderBgColor = "default" | "black" | "sepia" | "gray"

export interface ReaderChaptersContextValue {
	chapters: NormalizedChapter[]
	hasMore: boolean
	loading: boolean
	error: string | null
	loadMore: () => Promise<void>
	sentinelRef: RefObject<HTMLDivElement | null>
	prevChapter: NormalizedChapter | null
	nextChapter: NormalizedChapter | null
}

export interface ReaderConfigContextValue {
	mangaTitle: string
	mangaId: string
	currentChapterId: string
	switchChapter: (id: string) => Promise<void>
	readingMode: ReadingMode
	setReadingMode: (m: ReadingMode) => void
	filter: ReaderFilter
	setFilter: (f: ReaderFilter) => void
	bgColor: ReaderBgColor
	setBgColor: (b: ReaderBgColor) => void
}

export interface ReaderPlaybackContextValue {
	pageIndex: number
	pages: string[]
	totalPages: number
	pagesThumbs: string[]
	setIndex: (i: number) => void
	next: () => void
	prev: () => void
	chapterLoading: boolean
}

const ReaderChaptersContext = createContext<ReaderChaptersContextValue | null>(null)
const ReaderConfigContext = createContext<ReaderConfigContextValue | null>(null)
const ReaderPlaybackContext = createContext<ReaderPlaybackContextValue | null>(null)

export const useReaderChapters = () => {
	const ctx = useContext(ReaderChaptersContext)
	if (!ctx) throw new Error("ReaderChaptersContext missing")
	return ctx
}

export const useReaderConfig = () => {
	const ctx = useContext(ReaderConfigContext)
	if (!ctx) throw new Error("ReaderConfigContext missing")
	return ctx
}

export const useReaderPlayback = () => {
	const ctx = useContext(ReaderPlaybackContext)
	if (!ctx) throw new Error("ReaderPlaybackContext missing")
	return ctx
}

export const useReader = () => ({
	...useReaderConfig(),
	...useReaderPlayback(),
})

export { ReaderChaptersContext, ReaderConfigContext, ReaderPlaybackContext }
