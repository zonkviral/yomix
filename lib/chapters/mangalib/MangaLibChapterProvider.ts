import { getMangaChaptersList } from "@/lib/MangaDex/getMangaChaptersList"
import type { ChapterProvider } from "../types"

export const MangaLibChapterProvider: ChapterProvider = {
    source: "mangalib",

    async getChapterList(externalId, options) {
        const chapters = await getMangaChaptersList(
            externalId,
            options?.order,
            options?.limit,
            options?.translatedLanguage,
        )
        return chapters.map((chapter, index) => ({
            id: chapter.id,
            number: chapter.attributes.chapter || chapters[index - 1]?.attributes.chapter || "",
            title: chapter.attributes.title,
            publishedAt: chapter.attributes.publishAt,
            source: "mangalib",
        }))
    },
}
