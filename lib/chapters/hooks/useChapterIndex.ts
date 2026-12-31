"use client"

import { useCallback } from "react"
import useSWR from "swr"

import type { ChapterIndex, ChapterIndexEntry, ChapterSource } from "../types"

const NO_CHAPTERS: ChapterIndexEntry[] = []

const fetchIndex = async (url: string): Promise<ChapterIndex> => {
	const res = await fetch(url)
	if (!res.ok) throw new Error(`HTTP ${res.status}`)
	return res.json()
}

export const useChapterIndex = (mangaId: string, source: ChapterSource) => {
	const { data, error, isLoading, mutate } = useSWR<ChapterIndex>(
		`/api/chapters/index?${new URLSearchParams({ mangaId, source })}`,
		fetchIndex,
		{ revalidateOnFocus: false, errorRetryCount: 3 },
	)

	const retry = useCallback(() => {
		void mutate()
	}, [mutate])

	return {
		chapters: data?.chapters ?? NO_CHAPTERS,
		loading: isLoading,
		error: error instanceof Error ? error.message : null,
		retry,
	}
}
