import { getMangaChaptersList } from "@/lib/MangaDex/getMangaChaptersList"
import type { ChapterProvider } from "../types"

export const MangaDexChapterProvider: ChapterProvider = {
    source: "mangadex",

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
            publishedAt: new Date(chapter.attributes.publishAt),
            source: "mangadex",
        }))
    },
}
