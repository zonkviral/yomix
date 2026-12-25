export const CHAPTER_SOURCES = ["mangadex", "remanga", "mangalib", "senkuro"] as const

export type ChapterSource = (typeof CHAPTER_SOURCES)[number]

export interface NormalizedChapter {
	id: string
	number: string
	volume?: string | number | null
	title: string | null
	publishedAt?: Date
	source: ChapterSource
}

export interface ChapterListPage {
	chapters: NormalizedChapter[]
	nextCursor: string | null
}

export interface ChapterListOptions {
	limit?: number
	order?: "asc" | "desc"
	cursor?: string | null
	translatedLanguage?: "ru" | "en"
}

export interface AvailableSource {
	source: ChapterSource
}

export interface ChapterAssets {
	pages: string[]
	thumbs?: string[]
}

export interface ChapterProvider {
	readonly source: ChapterSource
	getChapterList(sourceMangaId: string, options?: ChapterListOptions): Promise<ChapterListPage>
	getChapterAssets(sourceMangaId: string, chapterId: string): Promise<ChapterAssets>
}
