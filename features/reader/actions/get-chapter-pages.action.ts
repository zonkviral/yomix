"use server"

import { getManga } from "@/features/manga/services/get-manga"
import { resolveMangaSource } from "@/lib/chapters/getAvailableSources"
import { getChapterProvider } from "@/lib/chapters/registry"
import { parseSource } from "@/lib/chapters/utils/parseSource"
import { getSystemLang } from "@/lib/i18n/getSystemLang"
import { isMangaDexId } from "@/lib/mangadex/helpers"

export const getChapterAssetsAction = async (
	mangaId: string,
	source: string,
	chapterId: string,
) => {
	if (!isMangaDexId(mangaId) || !chapterId || chapterId.length > 200) {
		return { ok: false, error: "Invalid chapter" } as const
	}

	const requested = parseSource(source)
	try {
		const { shikimori } = await getManga(mangaId, await getSystemLang())
		const resolved = await resolveMangaSource(
			mangaId,
			requested,
			shikimori?.externalLinks ?? [],
		)
		if (resolved.source !== requested || !resolved.externalId) {
			return { ok: false, error: "Source unavailable" } as const
		}

		const { pages, thumbs, prev, next } = await getChapterProvider(requested).getChapterAssets({
			sourceMangaId: resolved.externalId,
			chapterId,
		})
		return { ok: true, pages, thumbs: thumbs ?? pages, prev, next } as const
	} catch {
		return { ok: false, error: "Failed to load chapter" } as const
	}
}
