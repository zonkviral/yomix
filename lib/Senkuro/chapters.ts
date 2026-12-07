import { senkuroRequest } from "./client"
import { CHAPTERS_QUERY } from "./queries"

import { SenkuroChapter } from "./types"

type ChaptersData = {
    mangaChapters: {
        edges: { node: SenkuroChapter }[]
        pageInfo: { hasNextPage: boolean; endCursor: string | null }
    }
}

export const getChapters = async (
    branchId: string,
    order: "ASC" | "DESC" = "DESC",
    after: string | null = null,
): Promise<ChaptersData> => {
    const data: ChaptersData = await senkuroRequest("fetchMangaChapters", CHAPTERS_QUERY, {
        branchId,
        after,
        orderBy: { direction: order, field: "NUMBER" },
    })
    console.log(data.mangaChapters)
    return data
}
