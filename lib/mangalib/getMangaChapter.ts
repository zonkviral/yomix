import { MANGALIB_URL } from "./constants"
import type { ChapterDetails } from "./type"

export const getMangaChapter = async (
	slug: string,
	volume: string,
	number: string,
): Promise<ChapterDetails> => {
	const res = await fetch(
		`${MANGALIB_URL}/api/manga/${encodeURIComponent(slug)}/chapter?volume=${encodeURIComponent(volume)}&number=${encodeURIComponent(number)}`,
		{
			headers: {
				Accept: "application/json",
				"Site-Id": "1",
				Referer: "https://mangalib.me/",
				Origin: "https://mangalib.me",
			},
			next: { revalidate: 60 * 60 * 24 },
		},
	)
	if (!res.ok) {
		console.error("getMangaChapter", res.status)
		throw new Error(`MangaLib chapter fetch failed with status ${res.status}`)
	}
	if (!res.ok) throw new Error(`MangaLib chapter ${res.status}`)
	return (await res.json()).data as ChapterDetails
}
