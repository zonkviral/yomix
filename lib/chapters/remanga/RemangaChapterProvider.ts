import { getMangaByName } from "@/lib/Remanga/getMangabyName"
import type { ChapterProvider } from "../types"
import { getMangaChaptersList } from "@/lib/Remanga/getMangaChaptersList"

export const RemangaChapterProvider: ChapterProvider = {
    source: "remanga",

    async getChapterList(externalId, options) {
        const manga = await getMangaByName(`${externalId}_`)
        if (!manga?.branches?.[0]?.id) return []
        console.log("manga", manga)

        const chapters = await getMangaChaptersList(
            manga.branches[0].id.toString(),
            options?.page,
            options?.limit,
            options?.order,
        )
        console.log("chapters", chapters)
        return chapters.map((chapter) => ({
            id: chapter.id.toString(),
            number: chapter.chapter,
            title: chapter.name,
            publishedAt: new Date(chapter.upload_date),
            source: "remanga",
        }))
    },
}
