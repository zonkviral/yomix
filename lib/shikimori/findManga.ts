import { unstable_cache } from "next/cache"

import { FIND_MANGA_QUERY } from "./queries"
import { shikimoriClient } from "./client"
import { findBestMatch } from "./matchManga"

import { ShikimoriCandidate } from "./types"

const findMangaCached = unstable_cache(
    async (search: string): Promise<ShikimoriCandidate | null> => {
        const { mangas } = await shikimoriClient.request<{ mangas: ShikimoriCandidate[] }>(
            FIND_MANGA_QUERY,
            { search },
        )
        return findBestMatch(mangas, search)
    },
    ["shikimori-find-manga"],
    { revalidate: 60 * 60 * 24 },
)

export const findManga = async (search?: string | null): Promise<ShikimoriCandidate | null> => {
    const term = search?.trim()
    if (!term) return null
    try {
        return await findMangaCached(term)
    } catch (error) {
        console.error("findManga failed:", error)
        return null
    }
}
