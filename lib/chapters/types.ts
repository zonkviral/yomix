export type ChapterSource = "mangadex" | "remanga" | "mangalib" | "senkuro"

export interface NormalizedChapter {
    id: string
    number: string
    title: string | null
    publishedAt?: Date
    source: ChapterSource
}

export interface ChapterPage {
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

export interface ChapterProvider {
    readonly source: ChapterSource
    getChapterList(externalId: string, options?: ChapterListOptions): Promise<ChapterPage>
}
