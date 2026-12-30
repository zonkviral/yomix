import { notFound } from "next/navigation"

import { getManga } from "@/features/manga/services/get-manga"
import { MangaReader } from "@/features/reader/components/MangaReader"

import { resolveMangaSource } from "@/lib/chapters/getAvailableSources"
import { getChapterProvider } from "@/lib/chapters/registry"
import { parseSource } from "@/lib/chapters/utils/parseSource"

import { getSystemLang } from "@/lib/i18n/getSystemLang"

import { isMangaDexId } from "@/lib/mangadex/helpers"

import { getBookmarkByExternalId } from "@/lib/supabase/queries/bookmark-by-external-id"
import { createClient } from "@/lib/supabase/server"

interface Props {
	params: Promise<{ mangaId: string; chapterId: string }>
	searchParams: Promise<{ page?: string; source?: string; volume?: string; number?: string }>
}

const decodeId = (value: string) => {
	try {
		return decodeURIComponent(value)
	} catch {
		return null
	}
}

export const generateMetadata = async ({ params }: Props) => {
	const { mangaId } = await params
	if (!isMangaDexId(mangaId)) return {}
	const { title } = await getManga(mangaId, await getSystemLang())
	return { title }
}

const ChapterPage = async ({ params, searchParams }: Props) => {
	const { mangaId, chapterId } = await params
	const { page, source } = await searchParams
	const supabase = await createClient()
	const {
		data: { user },
	} = await supabase.auth.getUser()

	const id = decodeId(chapterId)
	if (!isMangaDexId(mangaId) || !id || id.length > 200) notFound()

	const requested = parseSource(source)
	const [{ title, shikimori }, bookmark] = await Promise.all([
		getManga(mangaId, await getSystemLang()),
		user ? getBookmarkByExternalId(user.id, mangaId) : null,
	])

	const resolved = await resolveMangaSource(mangaId, requested, shikimori?.externalLinks ?? [])
	if (resolved.source !== requested || !resolved.externalId) notFound()
	console.log(resolved.externalId)
	const chapter = await getChapterProvider(requested).getChapterAssets(
		resolved.externalId,
		chapterId,
	)
	if (!chapter.pages.length) notFound()

	return (
		<MangaReader
			bookmark={bookmark}
			mangaTitle={title}
			mangaId={mangaId}
			source={requested}
			initialChapterId={id}
			initialPage={Math.max(0, (Number(page) || 1) - 1)}
			initialPages={chapter.pages}
			initialPagesThumbs={chapter.thumbs ?? chapter.pages}
		/>
	)
}

export default ChapterPage
