import { getMangaLibSlugUrl } from "@/lib/MangaLib/getMangaLibSlugUrl"
import { getMangaChaptersList } from "@/lib/MangaLib/getMangaChaptersList"

import { parseCreatedAt } from "../utils/parseCreatedAt"

import type { ChapterProvider } from "../types"

export const MangaLibChapterProvider: ChapterProvider = {
    source: "mangalib",

    async getChapterList(externalId, options) {
        const slug = await getMangaLibSlugUrl(externalId)
        const chapters = await getMangaChaptersList(slug!, options?.order)
        return {
            chapters: chapters.map((chapter, index) => ({
                id: String(chapter.id),
                number: chapter.number || chapters[index - 1]?.number || "",
                title: chapter.name,
                publishedAt: chapter.branches?.[0]?.created_at
                    ? parseCreatedAt(chapter.branches[0].created_at)
                    : undefined,
                source: "mangalib",
            })),
            nextCursor: null,
        }
    },
}
