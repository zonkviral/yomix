import { BASE_URL } from "./constants"

import { apiFetchHandler } from "@/utils/apiFetchHandler"

import { Chapter } from "./types"

interface Response {
    data: Chapter[]
}
interface MangaChapterList {
    (
        id: string,
        order?: "asc" | "desc",
        limit?: number,
        translatedLanguage?: string,
    ): Promise<Chapter[]>
}

export const getMangaChaptersList: MangaChapterList = async (
    id,
    order = "asc",
    limit = 500,
    translatedLanguage = "ru",
) => {
    const data = await apiFetchHandler<Response>(
        `${BASE_URL}/manga/${id}/feed?translatedLanguage[]=${translatedLanguage}&order[chapter]=${order}&limit=${limit}`,
    )
    return data.data
}
