import { MANGALIB_URL } from "./constants"

import { Chapter } from "./type"

interface MangaLibChapterResponse {
    data: Chapter[]
}

export const getMangaChaptersList = async (
    slug: string,
    order?: "asc" | "desc",
): Promise<Chapter[]> => {
    const res = await fetch(`${MANGALIB_URL}/api/manga/${encodeURIComponent(slug)}/chapters`, {
        headers: {
            Accept: "application/json",
            "Site-Id": "1",
            Referer: "https://mangalib.me/",
            Origin: "https://mangalib.me",
        },
        next: { revalidate: 60 * 60 * 24 },
    })
    if (!res.ok) {
        console.error("getMangaChaptersList", res.status)
        return []
    }
    const json = (await res.json()) as MangaLibChapterResponse
    return order === "desc" ? json.data.reverse() : json.data
}
