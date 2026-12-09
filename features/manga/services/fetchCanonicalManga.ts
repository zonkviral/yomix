import "server-only"

import { getCoverUrl } from "@/lib/mangadex/getCoverUrl"
import { getLastChapterNumber, getMangaAggregate } from "@/lib/mangadex/getMangaAggregate"
import { getMangaById } from "@/lib/mangadex/getMangaById"
import { getAuthor } from "@/lib/mangadex/helpers"
import type { Manga as MangaDexManga } from "@/lib/mangadex/types"

import { findManga } from "@/lib/shikimori/findManga"

import type { TitleInput } from "@/lib/supabase/type"

import { addRussianFallback, buildTitleList, pickTitle } from "./titles"

export interface CanonicalManga {
	externalId: string
	author: string | null
	status: string | null
	coverUrl: string | null
	totalChapters: number | null
	genres: string[]
	titles: TitleInput[]
}

export const toCanonical = (
	manga: MangaDexManga,
	extras: { totalChapters?: number | null; russianFallback?: string | null } = {},
): CanonicalManga => {
	const author = getAuthor(manga)
	return {
		externalId: manga.id,
		author: author === "Unknown" ? null : author,
		status: manga.attributes.status,
		coverUrl: getCoverUrl(manga, 256),
		totalChapters: extras.totalChapters ?? null,
		genres: manga.attributes.tags
			.filter((tag) => tag.attributes.group === "genre")
			.map((tag) => tag.attributes.name.en)
			.filter(Boolean),
		titles: addRussianFallback(buildTitleList(manga), extras.russianFallback),
	}
}

export const fetchCanonicalManga = async (externalId: string): Promise<CanonicalManga | null> => {
	const [mangaDex, aggregate] = await Promise.all([
		getMangaById(externalId, { throwOnNotFound: true }).catch(() => null),
		getMangaAggregate(externalId).catch(() => null),
	])
	if (!mangaDex) return null

	let russianFallback: string | null = null
	const titles = buildTitleList(mangaDex)
	if (!titles.some((t) => t.lang === "ru")) {
		const term = pickTitle(titles, "en") ?? titles[0]?.title
		russianFallback = (await findManga(term))?.russian ?? null
	}

	const last = aggregate ? getLastChapterNumber(aggregate) : 0
	return toCanonical(mangaDex, { totalChapters: last > 0 ? last : null, russianFallback })
}
