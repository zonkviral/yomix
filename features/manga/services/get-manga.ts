import { unstable_cache } from "next/cache"

import { cache } from "react"

import { getMangaById } from "@/lib/mangadex/getMangaById"
import { getMangaStatistics } from "@/lib/mangadex/getMangaStatistics"

import { findManga } from "@/lib/shikimori/findManga"

import { addRussianFallback, buildTitleList, pickTitle } from "./titles"

const loadMangaDex = unstable_cache(getMangaById, ["mangadex-manga"], { revalidate: 60 * 60 * 24 })
const loadShikimori = unstable_cache(findManga, ["shikimori-manga"], {
	revalidate: 60 * 60 * 24 * 7,
})

export const getCachedStatistics = unstable_cache(getMangaStatistics, ["mangadex-stats"], {
	revalidate: 60 * 60,
})

export const getManga = cache(async (mangaId: string, lang: "ru" | "en") => {
	const mangaDex = await loadMangaDex(mangaId)
	const mainTitle = Object.values(mangaDex.attributes.title)[0]
	const baseTitles = buildTitleList(mangaDex)
	const shikimori = await loadShikimori(pickTitle(baseTitles, "en") ?? mainTitle).catch(
		() => null,
	)
	const titles = addRussianFallback(baseTitles, shikimori?.russian)

	return { mangaDex, shikimori, mainTitle, titles, title: pickTitle(titles, lang) ?? mainTitle }
})
