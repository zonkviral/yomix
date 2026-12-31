import type { ChapterListPage, NormalizedChapter } from "./types"

export const MAX_INDEX_PAGES = 60

export const collectChapters = async (
	fetchPage: (cursor: string | null) => Promise<ChapterListPage>,
	maxPages = MAX_INDEX_PAGES,
): Promise<{ chapters: NormalizedChapter[]; truncated: boolean }> => {
	const byId = new Map<string, NormalizedChapter>()
	let cursor: string | null = null

	for (let page = 0; page < maxPages; page++) {
		const result = await fetchPage(cursor)
		for (const chapter of result.chapters) byId.set(chapter.id, chapter)

		const next = result.nextCursor
		if (!next || next === cursor) return { chapters: [...byId.values()], truncated: false }
		cursor = next
	}

	return { chapters: [...byId.values()], truncated: true }
}
