import { notFound } from "next/navigation"

import { getManga } from "@/features/manga/services/get-manga"
import { MangaReader } from "@/features/reader/components/MangaReader"

import { getChapterProvider } from "@/lib/chapters/registry"
import { parseSource } from "@/lib/chapters/utils/parseSource"

import { getSystemLang } from "@/lib/i18n/getSystemLang"

interface Props {
	params: Promise<{ mangaId: string; chapterId: string }>
	searchParams: Promise<{ page?: string; source?: string; ext?: string }>
}

export const generateMetadata = async ({ params }: Props) => {
	const { mangaId } = await params
	const { title } = await getManga(mangaId, await getSystemLang())
	return { title }
}

const ChapterPage = async ({ params, searchParams }: Props) => {
	const { mangaId, chapterId } = await params
	const { page, source } = await searchParams

	const activeSource = parseSource(source)

	const id = decodeURIComponent(chapterId)

	const { title, shikimori } = await getManga(mangaId, "ru")
	// const externalId = await getSourceExternalId(
	// 	mangaId,
	// 	activeSource,
	// 	shikimori?.externalLinks ?? [],
	// )
	// if (!externalId) notFound()
	// const chapter = await getChapterProvider(activeSource).getChapterPages(externalId, id)

	return (
		<MangaReader
			mangaTitle={title}
			chapterList={[]}
			mangaId={mangaId}
			initialChapterId={id}
			initialPage={Math.max(0, (Number(page) || 1) - 1)}
			initialPages={[]}
			initialPagesThumbs={[]}
		/>
	)
}

export default ChapterPage
