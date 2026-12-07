import { getMangaChaptersList } from "@/lib/MangaDex/getMangaChaptersList"

import type { ChapterProvider } from "../types"

import { InvalidCursorError } from "../errors"
import { parseCreatedAt } from "../utils/parseCreatedAt"

const MAX_OFFSET = 10000

export const MangaDexChapterProvider: ChapterProvider = {
    source: "mangadex",

    async getChapterList(externalId, options) {
        const offset = options?.cursor == null ? 0 : Number(options.cursor)

        if (!Number.isInteger(offset) || offset < 0 || offset > MAX_OFFSET) {
            throw new InvalidCursorError()
        }

        const { chapters, total } = await getMangaChaptersList(
            externalId,
            options?.order,
            options?.limit,
            offset,
            options?.translatedLanguage,
        )
        const next = offset + chapters.length

        return {
            chapters: chapters.map((chapter) => ({
                id: chapter.id,
                number: chapter.attributes.chapter || "",
                title: chapter.attributes.title,
                publishedAt: parseCreatedAt(chapter.attributes.publishAt),
                source: "mangadex",
            })),
            nextCursor: chapters.length > 0 && next < total ? String(next) : null,
        }
    },
}
