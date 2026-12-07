import { apiFetchHandler } from "@/utils/apiFetchHandler"
import { REMANGA_URL } from "./constants"
import { ReManga } from "./types"

export const getMangaByName = async (slug: string): Promise<ReManga | null> => {
    try {
        const data = await apiFetchHandler<ReManga>(`${REMANGA_URL}/api/v2/titles/${slug}/`)
        return data ?? null
    } catch {
        throw new Error(`Failed to fetch manga by name: ${slug}`)
    }
}
