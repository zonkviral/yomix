import { MangaDetailView } from "@/features/manga/components/MangaDetailView/MangaDetailView"
import { getCachedStatistics, getManga } from "@/features/manga/services/get-manga"

import { resolveMangaSource, toAvailableSources } from "@/lib/chapters/getAvailableSources"
import { getChapterProvider } from "@/lib/chapters/registry"
import type { ChapterListPage, ChapterSource } from "@/lib/chapters/types"
import { parseSource } from "@/lib/chapters/utils/parseSource"

import { getSystemLang } from "@/lib/i18n/getSystemLang"

import { getCoverUrl } from "@/lib/mangadex/getCoverUrl"
import { getArtist, getAuthor, getTags } from "@/lib/mangadex/helpers"

import { getBookmarkByExternalId } from "@/lib/supabase/queries/bookmark-by-external-id"
import { createClient } from "@/lib/supabase/server"

import { htmlTagsRemover } from "@/utils/htmlTagsRemover"

interface MangaDetailsPageProps {
	params: Promise<{ mangaId: string }>
	searchParams: Promise<{ tab?: string; source?: ChapterSource }>
}

export const MangaDetailsPage = async ({ params, searchParams }: MangaDetailsPageProps) => {
	const { mangaId } = await params
	const { tab, source } = await searchParams
	const systemLang = await getSystemLang()
	const supabase = await createClient()
	const {
		data: { user },
	} = await supabase.auth.getUser()

	const [
		activeBookmark,
		{ mangaDex, shikimori, mainTitle, titles, title: fullTitle },
		statistic,
	] = await Promise.all([
		user ? getBookmarkByExternalId(user.id, mangaId) : null,
		getManga(mangaId, systemLang),
		getCachedStatistics(mangaId),
	])

	const coverUrl = getCoverUrl(mangaDex)

	const description = htmlTagsRemover(
		mangaDex.attributes.description[systemLang] ??
			(systemLang === "ru" ? shikimori?.description : undefined) ??
			mangaDex.attributes.description.en ??
			"",
	)
	const activeBookmarkWithTitle = activeBookmark
		? { ...activeBookmark, manga: { ...activeBookmark.manga, title: fullTitle } }
		: null

	let activeSource: ChapterSource = "mangadex"
	let activeExternalId: string | null = null
	let availableSources = toAvailableSources([])
	let initialPage: ChapterListPage = { chapters: [], nextCursor: null }

	if (tab === "chapters") {
		const resolved = await resolveMangaSource(
			mangaId,
			parseSource(source),
			shikimori?.externalLinks ?? [],
		)
		activeSource = resolved.source
		activeExternalId = resolved.externalId
		availableSources = resolved.availableSources

		if (activeExternalId) {
			initialPage = await getChapterProvider(activeSource).getChapterList(activeExternalId, {
				order: "desc",
				limit: 100,
				translatedLanguage: systemLang,
			})
		}
	}
	return (
		<MangaDetailView
			id={mangaId}
			title={mainTitle}
			altTitle={fullTitle}
			coverUrl={coverUrl}
			rating={statistic.rating.average}
			description={description}
			chapterSourceList={initialPage}
			availableSources={availableSources}
			activeTab={tab}
			activeBookmark={activeBookmarkWithTitle}
			activeSource={activeSource}
			activeExternalId={activeExternalId}
			manga={{
				id: mangaId,
				external_id: mangaId,
				title: fullTitle,
				titles,
				author: getAuthor(mangaDex),
				cover_url: getCoverUrl(mangaDex, 256) ?? "",
				total_chapters: shikimori?.chapters ?? null,
				reading_progress: [],
			}}
			info={{
				author: getAuthor(mangaDex),
				artist: getArtist(mangaDex),
				status: mangaDex.attributes.status,
				year: mangaDex.attributes.year,
				tags: getTags(mangaDex),
				languages: mangaDex.attributes.availableTranslatedLanguages,
			}}
		/>
	)
}

export default MangaDetailsPage
