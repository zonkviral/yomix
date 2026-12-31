import "server-only"

import { getManga } from "@/features/manga/services/get-manga"
import { resolveMangaSource } from "@/lib/chapters/getAvailableSources"
import type { ChapterSource } from "@/lib/chapters/types"
import { parseSource } from "@/lib/chapters/utils/parseSource"
import { getSystemLang } from "@/lib/i18n/getSystemLang"
import { isMangaDexId } from "@/lib/mangadex/helpers"

export type ResolvedChapterRequest =
	| {
			ok: true
			source: ChapterSource
			externalId: string
			lang: Awaited<ReturnType<typeof getSystemLang>>
	  }
	| { ok: false; error: string; status: number }

export const resolveChapterRequest = async (
	params: URLSearchParams,
): Promise<ResolvedChapterRequest> => {
	const mangaId = params.get("mangaId")
	const requested = params.get("source")

	if (!mangaId || !isMangaDexId(mangaId)) return { ok: false, error: "bad mangaId", status: 400 }
	const source = requested ? parseSource(requested) : null
	if (!source || source !== requested) return { ok: false, error: "bad source", status: 400 }

	const lang = await getSystemLang()
	const links =
		source === "mangadex"
			? []
			: ((await getManga(mangaId, lang)).shikimori?.externalLinks ?? [])
	const resolved = await resolveMangaSource(mangaId, source, links)
	if (resolved.source !== source || !resolved.externalId) {
		return { ok: false, error: "source unavailable", status: 404 }
	}

	return { ok: true, source, externalId: resolved.externalId, lang }
}
