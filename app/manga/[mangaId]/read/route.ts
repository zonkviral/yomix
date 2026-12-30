import { unstable_rethrow } from "next/navigation"
import { type NextRequest, NextResponse } from "next/server"

import { getManga } from "@/features/manga/services/get-manga"
import { resolveMangaSource } from "@/lib/chapters/getAvailableSources"
import { getChapterProvider } from "@/lib/chapters/registry"
import { parseSource } from "@/lib/chapters/utils/parseSource"
import { getSystemLang } from "@/lib/i18n/getSystemLang"
import { isMangaDexId } from "@/lib/mangadex/helpers"

export async function GET(req: NextRequest, { params }: { params: Promise<{ mangaId: string }> }) {
	const { mangaId } = await params
	if (!isMangaDexId(mangaId)) return new NextResponse("Not found", { status: 404 })

	const requested = parseSource(req.nextUrl.searchParams.get("source") ?? undefined)
	const chaptersTab = new URL(`/manga/${mangaId}?tab=chapters&source=${requested}`, req.url)

	try {
		const lang = await getSystemLang()
		const { shikimori } = await getManga(mangaId, lang)
		const resolved = await resolveMangaSource(
			mangaId,
			requested,
			shikimori?.externalLinks ?? [],
		)
		if (resolved.source !== requested || !resolved.externalId) {
			return NextResponse.redirect(chaptersTab)
		}

		const { chapters } = await getChapterProvider(requested).getChapterList(
			resolved.externalId,
			{
				order: "asc",
				limit: 1,
				translatedLanguage: lang,
			},
		)
		const first = chapters[0]
		if (!first) return NextResponse.redirect(chaptersTab)

		const chapterPath = `/manga/${mangaId}/chapter/${encodeURIComponent(first.id)}`
		return NextResponse.redirect(new URL(`${chapterPath}?source=${requested}&page=1`, req.url))
	} catch (e) {
		unstable_rethrow(e)
		console.error("read route:", requested, mangaId, e)
		return NextResponse.redirect(chaptersTab)
	}
}
