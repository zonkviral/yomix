import { MANGALIB_IMG_URL } from "@/lib/mangalib/constants"

import { getMangaChapter } from "@/lib/mangalib/getMangaChapter"
import { getMangaChaptersList } from "@/lib/mangalib/getMangaChaptersList"
import { getMangaLibSlugUrl } from "@/lib/mangalib/getMangaLibSlugUrl"
import type { ChapterProvider } from "../types"
import { parseCreatedAt } from "../utils/parseCreatedAt"

export const MangaLibChapterProvider: ChapterProvider = {
	source: "mangalib",

	async getChapterList(slug, options) {
		const mangaId = await getMangaLibSlugUrl(slug)
		if (!mangaId) {
			return { chapters: [], nextCursor: null }
		}
		const chapters = await getMangaChaptersList(mangaId, options?.order)
		return {
			chapters: chapters.map((chapter, index) => ({
				id: String(chapter.id),
				volume: chapter.volume,
				number: chapter.number || chapters[index - 1]?.number || "",
				title: chapter.name,
				publishedAt: chapter.branches?.[0]?.created_at
					? parseCreatedAt(chapter.branches[0].created_at)
					: undefined,
				source: "mangalib",
			})),
			nextCursor: null,
		}
	},
	async getChapterAssets({ sourceMangaId, chapterId }) {
		const mangaId = await getMangaLibSlugUrl(sourceMangaId)
		if (!mangaId) throw new Error("MangaLib manga not found")

		const chapter = (await getMangaChaptersList(mangaId)).find(
			(c) => String(c.id) === chapterId,
		)
		if (!chapter) throw new Error("MangaLib chapter not found")

		const { pages } = await getMangaChapter(mangaId, chapter.volume, chapter.number)
		return {
			pages: pages.map(
				(p) =>
					`/api/mangalib-image?url=${encodeURIComponent(`${MANGALIB_IMG_URL}/${p.url}`)}`,
			),
			thumbs: [],
			prev: null,
			next: null,
		}
	},
}
