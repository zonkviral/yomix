export type ChapterSource = "mangadex" | "remanga" | "mangalib" | "senkuro"

export interface NormalizedChapter {
    id: string
    number: string
    title: string | null
    publishedAt: Date
    source: ChapterSource
}

export interface ChapterListOptions {
    limit?: number
    order?: "asc" | "desc"
    page?: number
    translatedLanguage?: "ru" | "en"
}

export interface AvailableSource {
    source: ChapterSource
}

export interface ChapterProvider {
    readonly source: ChapterSource
    getChapterList(externalId: string, options?: ChapterListOptions): Promise<NormalizedChapter[]>
}
