import { unstable_rethrow } from "next/navigation"
import { type NextRequest, NextResponse } from "next/server"

import { getManga } from "@/features/manga/services/get-manga"

import { InvalidCursorError } from "@/lib/chapters/errors"
import { resolveMangaSource } from "@/lib/chapters/getAvailableSources"
import { getChapterProvider } from "@/lib/chapters/registry"
import { parseSource } from "@/lib/chapters/utils/parseSource"
import { getSystemLang } from "@/lib/i18n/getSystemLang"
import { isMangaDexId } from "@/lib/mangadex/helpers"

const CURSOR = /^[A-Za-z0-9_-]{1,200}$/

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET(req: NextRequest) {
	const params = req.nextUrl.searchParams
	const mangaId = params.get("mangaId")
	const requested = params.get("source")
	const cursor = params.get("cursor")
	const order = params.get("order") === "asc" ? "asc" : "desc"

	if (!mangaId || !isMangaDexId(mangaId)) return fail("bad mangaId")
	const source = requested ? parseSource(requested) : null
	if (!source || source !== requested) return fail("bad source")
	if (cursor !== null && !CURSOR.test(cursor)) return fail("bad cursor")

	// TODO: Upstash rate limit (key by IP)

	try {
		const lang = await getSystemLang()
		const links =
			source === "mangadex"
				? []
				: ((await getManga(mangaId, lang)).shikimori?.externalLinks ?? [])
		const resolved = await resolveMangaSource(mangaId, source, links)
		if (resolved.source !== source || !resolved.externalId)
			return fail("source unavailable", 404)

		const page = await getChapterProvider(source).getChapterList(resolved.externalId, {
			cursor,
			order,
			translatedLanguage: lang,
		})
		return NextResponse.json(page)
	} catch (e) {
		unstable_rethrow(e)
		if (e instanceof InvalidCursorError) return fail("bad cursor")
		console.error("chapters route:", source, mangaId, e)
		return fail("upstream failed", 502)
	}
}
