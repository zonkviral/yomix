import { getMangaChaptersList } from "@/lib/mangalib/getMangaChaptersList"
import { getMangaLibSlugUrl } from "@/lib/mangalib/getMangaLibSlugUrl"

import type { ChapterProvider } from "../types"

import { parseCreatedAt } from "../utils/parseCreatedAt"

export const MangaLibChapterProvider: ChapterProvider = {
	source: "mangalib",

	async getChapterList(externalId, options) {
		const slug = await getMangaLibSlugUrl(externalId)
		if (!slug) {
			return { chapters: [], nextCursor: null }
		}
		const chapters = await getMangaChaptersList(slug, options?.order)
		return {
			chapters: chapters.map((chapter, index) => ({
				id: String(chapter.id),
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
	async getChapterAssets() {
		throw new Error("Chapter assets are not implemented for this source yet")
	},
}
