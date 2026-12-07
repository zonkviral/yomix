import { BASE_URL } from "./constants"

import { apiFetchHandler } from "@/utils/apiFetchHandler"

import { Chapter } from "./types"

interface Response {
    data: Chapter[]
    total: number
}
interface MangaChapterList {
    (
        id: string,
        order?: "asc" | "desc",
        limit?: number,
        offset?: number,
        translatedLanguage?: string,
    ): Promise<{ chapters: Chapter[]; total: number }>
}

export const getMangaChaptersList: MangaChapterList = async (
    id,
    order = "desc",
    limit = 100,
    offset = 0,
    translatedLanguage = "ru",
) => {
    const res = await apiFetchHandler<Response>(
        `${BASE_URL}/manga/${id}/feed?translatedLanguage[]=${translatedLanguage}&order[chapter]=${order}&limit=${limit}&offset=${offset}`,
    )
    return { chapters: res.data, total: res.total }
}
