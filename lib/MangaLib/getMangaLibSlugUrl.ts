import { MANGALIB_URL } from "./constants"

export const getMangaLibSlugUrl = async (slug: string): Promise<string | null> => {
    const res = await fetch(`${MANGALIB_URL}/api/manga/${encodeURIComponent(slug)}`, {
        headers: {
            Accept: "application/json",
            "Site-Id": "1",
            Referer: "https://mangalib.me/",
            Origin: "https://mangalib.me",
        },
        next: { revalidate: 60 * 60 * 24 },
    })

    if (!res.ok) {
        console.error("getMangaLibSlugUrl", res.status)
        return null
    }
    const json = (await res.json()) as { data?: { slug_url?: string } }
    return json.data?.slug_url ?? null
}
