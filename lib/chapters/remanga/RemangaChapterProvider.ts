import { unstable_cache } from "next/cache"

import { getMangaByName } from "@/lib/Remanga/getMangabyName"
import { getMangaChaptersList } from "@/lib/Remanga/getMangaChaptersList"

import { toRemangaSlug } from "./slug"

import type { ChapterProvider } from "../types"
import { parseCreatedAt } from "../utils/parseCreatedAt"

const getBranch = unstable_cache(
    async (externalId: string) => {
        const slug = toRemangaSlug(externalId)
        const manga = await getMangaByName(slug)
        const branch = manga?.branches?.[0]
        return branch ? { id: String(branch.id), total: branch.count_chapters } : null
    },
    ["remanga-branch"],
    { revalidate: 60 * 60 },
)

export const RemangaChapterProvider: ChapterProvider = {
    source: "remanga",

    async getChapterList(externalId, options) {
        const branch = await getBranch(externalId)
        if (!branch) return { chapters: [], nextCursor: null }

        const page = options?.cursor == null ? 1 : Number(options.cursor)
        const total = branch.total
        const count = options?.limit ?? 100

        const chapters = await getMangaChaptersList(
            branch.id,
            options?.cursor == null ? 1 : page,
            options?.limit,
            options?.order,
        )
        const nextCursor = chapters.length > 0 && page * count < total ? String(page + 1) : null

        return {
            chapters: chapters.map((chapter) => ({
                id: chapter.id.toString(),
                number: chapter.chapter,
                title: chapter.name,
                publishedAt: parseCreatedAt(chapter.upload_date),
                source: "remanga",
            })),
            nextCursor: nextCursor,
        }
    },
}
