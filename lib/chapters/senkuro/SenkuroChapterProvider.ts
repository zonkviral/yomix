import { unstable_cache } from "next/cache"
import { senkuroRequest } from "@/lib/senkuro/client"
import { getChapter } from "@/lib/senkuro/getChapter"
import { getChapters } from "@/lib/senkuro/getChapters"
import { MANGA_QUERY } from "@/lib/senkuro/queries"
import type { SenkuroChapter } from "@/lib/senkuro/types"
import type { ChapterProvider, NormalizedChapter } from "../types"
import { parseCreatedAt } from "../utils/parseCreatedAt"

const getBranchId = unstable_cache(
	async (slug: string): Promise<string | null> => {
		const data = await senkuroRequest<{ manga: { branches: { id: string }[] } | null }>(
			"fetchManga",
			MANGA_QUERY,
			{ slug },
		)
		return data.manga?.branches[0]?.id ?? null
	},
	["senkuro-branch"],
	{ revalidate: 60 * 60 },
)

const getCachedPage = unstable_cache(
	(branchId: string, direction: "ASC" | "DESC", after: string | null) =>
		getChapters(branchId, direction, after),
	["senkuro-chapters-page"],
	{ revalidate: 60 * 10 },
)

const toNormalized = (chapter: SenkuroChapter): NormalizedChapter => ({
	id: chapter.slug,
	number: chapter.number,
	title: chapter.name,
	publishedAt: parseCreatedAt(chapter.createdAt),
	source: "senkuro",
})

export const SenkuroChapterProvider: ChapterProvider = {
	source: "senkuro",

	async getChapterList(slug, options) {
		const branchId = await getBranchId(slug)
		if (!branchId) return { chapters: [], nextCursor: null }

		const direction = options?.order === "asc" ? "ASC" : "DESC"
		const { mangaChapters } = await getCachedPage(branchId, direction, options?.cursor ?? null)
		return {
			chapters: mangaChapters.edges.map((e) => toNormalized(e.node)),
			nextCursor: mangaChapters.pageInfo.hasNextPage
				? mangaChapters.pageInfo.endCursor
				: null,
		}
	},
	async getChapterAssets({ chapterId }) {
		const data = await getChapter(chapterId)
		const pages = data.pages.map((page) => page.image.original.url)
		const thumbs = data.pages.map((page) => page.image.compress.url)
		return {
			pages,
			thumbs,
			prev: data.prevSlug ? { id: data.prevSlug } : null,
			next: data.nextSlug ? { id: data.nextSlug } : null,
		}
	},
}
