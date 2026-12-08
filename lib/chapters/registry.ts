import { MangaDexChapterProvider } from "./mangadex/MangaDexChapterProvider"
import { MangaLibChapterProvider } from "./mangalib/MangaLibChapterProvider"
import { RemangaChapterProvider } from "./remanga/RemangaChapterProvider"
import { SenkuroChapterProvider } from "./senkuro/SenkuroChapterProvider"

import type { ChapterProvider, ChapterSource } from "./types"

const providers: Record<ChapterSource, ChapterProvider> = {
	mangadex: MangaDexChapterProvider,
	mangalib: MangaLibChapterProvider,
	remanga: RemangaChapterProvider,
	senkuro: SenkuroChapterProvider,
}

export const getChapterProvider = (source: ChapterSource): ChapterProvider => {
	return providers[source]
}
