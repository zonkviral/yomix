import { MangaDetailView } from "@/features/manga/components/MangaDetailView/MangaDetailView"
import { addRussianFallback, buildTitleList, pickTitle } from "@/features/manga/service/titles"

import { getCoverUrl } from "@/lib/MangaDex/getCoverUrl"
import { getMangaById } from "@/lib/MangaDex/getMangaById"
import { getMangaStatistics } from "@/lib/MangaDex/getMangaStatistics"
import { getArtist, getAuthor, getTags } from "@/lib/MangaDex/helpers"

import { getChapterProvider } from "@/lib/chapters/registry"
import { ChapterSource, NormalizedChapter } from "@/lib/chapters/types"
import {
    getSourceLinks,
    resolveSourceExternalId,
    toAvailableSources,
} from "@/lib/chapters/getAvailableSources"

import { findManga } from "@/lib/shikimori/findManga"
import { getBookmarkByExternalId } from "@/lib/supabase/queries/bookmark-by-external-id"
import { createClient } from "@/lib/supabase/server"

import { getSystemLang } from "@/lib/i18n/getSystemLang"

import { htmlTagsRemover } from "@/utils/htmlTagsRemover"
import { getMangaChaptersList } from "@/lib/MangaDex/getMangaChaptersList"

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

    const [activeBookmark, mangaDex, statistic, chapterList] = await Promise.all([
        user ? getBookmarkByExternalId(user.id, mangaId) : null,
        getMangaById(mangaId),
        getMangaStatistics(mangaId),
        getMangaChaptersList(mangaId),
    ])

    const coverUrl = getCoverUrl(mangaDex)

    const mainTitle = Object.values(mangaDex.attributes.title)[0]
    const baseTitles = buildTitleList(mangaDex)
    const shikimoriMetadata = await findManga(pickTitle(baseTitles, "en") ?? mainTitle).catch(
        () => null,
    )
    const titles = addRussianFallback(baseTitles, shikimoriMetadata?.russian)
    const fullTitle = pickTitle(titles, systemLang) ?? mainTitle

    const description = htmlTagsRemover(
        mangaDex.attributes.description[systemLang] ??
            (systemLang === "ru" ? shikimoriMetadata?.description : undefined) ??
            mangaDex.attributes.description["en"] ??
            "",
    )
    const activeBookmarkWithTitle = activeBookmark
        ? { ...activeBookmark, manga: { ...activeBookmark.manga, title: fullTitle } }
        : null

    const links = tab === "chapters" ? getSourceLinks(shikimoriMetadata?.externalLinks ?? []) : []
    const availableSources = toAvailableSources(links)
    const activeSource: ChapterSource = links.some((l) => l.source === source)
        ? source!
        : "mangadex"

    let chapterSourceList: NormalizedChapter[] = []
    if (tab === "chapters") {
        const link = links.find((l) => l.source === activeSource)
        const externalId =
            activeSource === "mangadex"
                ? mangaId
                : link
                  ? await resolveSourceExternalId(link)
                  : null

        if (externalId) {
            chapterSourceList = await getChapterProvider(activeSource).getChapterList(externalId, {
                order: "desc",
                translatedLanguage: systemLang === "ru" ? "ru" : "en",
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
            chapterSourceList={chapterSourceList}
            availableSources={availableSources}
            activeTab={tab}
            activeBookmark={activeBookmarkWithTitle}
            activeSource={activeSource}
            manga={{
                id: mangaId,
                external_id: mangaId,
                title: fullTitle,
                titles,
                author: getAuthor(mangaDex),
                cover_url: getCoverUrl(mangaDex, 256) ?? "",
                total_chapters: parseFloat(
                    chapterList[chapterList.length - 1]?.attributes.chapter || "0",
                ),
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
