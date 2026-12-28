import { senkuroRequest } from "./client"
import { CHAPTER_QUERY } from "./queries"
import type { SenkuroChapterDetails } from "./types"

type chapterResponse = {
	mangaChapter: SenkuroChapterDetails
}

export const getChapter = async (slug: string, cdnQuality: string = "auto") => {
	const data = await senkuroRequest<Promise<chapterResponse>>(
		"fetchMangaChapter",
		CHAPTER_QUERY,
		{ slug, cdnQuality },
	)
	return data.mangaChapter
}
