import { useEffect, useRef } from "react"

import type { NormalizedChapter } from "@/lib/chapters/types"

const MAX_AUTO_PAGES = 10

export const useLoadAroundCurrent = (
	chapters: NormalizedChapter[],
	currentChapterId: string,
	{
		hasMore,
		loading,
		error,
		loadMore,
	}: { hasMore: boolean; loading: boolean; error: string | null; loadMore: () => Promise<void> },
) => {
	const autoLoadsRef = useRef(0)

	useEffect(() => {
		if (chapters.length === 0 || !hasMore || loading || error) return

		const index = chapters.findIndex((chapter) => chapter.id === currentChapterId)
		const needMore = index === -1 || index >= chapters.length - 2
		if (!needMore) {
			autoLoadsRef.current = 0
			return
		}
		if (autoLoadsRef.current >= MAX_AUTO_PAGES) return

		autoLoadsRef.current += 1
		void loadMore()
	}, [chapters, currentChapterId, hasMore, loading, error, loadMore])
}
