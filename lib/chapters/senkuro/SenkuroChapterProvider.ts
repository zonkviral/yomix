import type { ChapterProvider } from "../types"
import { getMangaChaptersList } from "@/lib/Remanga/getMangaChaptersList"

export const SenkuroChapterProvider: ChapterProvider = {
    source: "senkuro",

    async getChapterList(externalId, options) {
        const chapters = await getMangaChaptersList(
            externalId,
            options?.page,
            options?.limit,
            options?.order,
        )
        return chapters.map((chapter) => ({
            id: chapter.id.toString(),
            number: chapter.chapter,
            title: chapter.name,
            publishedAt: new Date(chapter.upload_date),
            source: "senkuro",
        }))
    },
}
