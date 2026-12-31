import "server-only"

import { unstable_cache } from "next/cache"
import { collectChapters } from "./collect-chapters"
import { EmptyChapterIndexError } from "./errors"
import { getChapterProvider } from "./registry"
import type { ChapterIndex, ChapterSource } from "./types"

const cachedIndex = unstable_cache(
	async (
		source: ChapterSource,
		sourceMangaId: string,
		lang: "ru" | "en",
	): Promise<ChapterIndex> => {
		const provider = getChapterProvider(source)
		const { chapters, truncated } = await collectChapters((cursor) =>
			provider.getChapterList(sourceMangaId, {
				order: "desc",
				cursor,
				translatedLanguage: lang,
			}),
		)

		if (chapters.length === 0)
			throw new EmptyChapterIndexError(`Empty chapter index for ${source}`)

		return {
			chapters: chapters.map(({ id, number, volume, title, source }) => ({
				id,
				number,
				volume,
				title,
				source,
			})),
			truncated,
		}
	},
	["chapter-index"],
	{ revalidate: 60 * 10 },
)

export const getChapterIndex = async (
	source: ChapterSource,
	sourceMangaId: string,
	lang: "ru" | "en",
): Promise<ChapterIndex> => {
	try {
		return await cachedIndex(source, sourceMangaId, lang)
	} catch (err) {
		if (err instanceof Error && err.name === "EmptyChapterIndexError") {
			return { chapters: [], truncated: false }
		}
		throw err
	}
}
