import { REMANGA_URL } from "./constants"

import { apiFetchHandler } from "@/utils/apiFetchHandler"

import { Chapter } from "./types"

const OrderMapping: Record<"asc" | "desc", string> = {
    asc: "index",
    desc: "-index",
}

interface ChapterResponse {
    content: Chapter[]
}

export const getMangaChaptersList = async (
    id: string,
    page: number | undefined = 1,
    limit: number | undefined = 100,
    order: "asc" | "desc" | undefined = "desc",
): Promise<Chapter[]> => {
    const data = await apiFetchHandler<ChapterResponse>(
        `${REMANGA_URL}/api/titles/chapters/?branch_id=${id}&page=${page}&count=${limit}&ordering=${OrderMapping[order]}`,
    )
    return data.content
}
