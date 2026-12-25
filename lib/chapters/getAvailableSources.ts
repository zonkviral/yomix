import type { ShikimoriCandidate } from "../shikimori/types"
import type { AvailableSource, ChapterSource } from "./types"
import { parseExternalId } from "./utils/parseExternalId"

const SOURCE_KIND_MAP: Partial<Record<string, ChapterSource>> = {
	remanga: "remanga",
	mangalib: "mangalib",
	senkuro: "senkuro",
}

export interface SourceLink {
	source: ChapterSource
	url: string
}

export const getSourceLinks = (
	externalLinks: ShikimoriCandidate["externalLinks"],
): SourceLink[] => {
	const seen = new Set<ChapterSource>()
	const links: SourceLink[] = []
	for (const link of externalLinks) {
		const source = SOURCE_KIND_MAP[link.kind]
		if (!source || seen.has(source)) continue
		seen.add(source)
		links.push({ source, url: link.url })
	}
	return links
}

export const toAvailableSources = (links: SourceLink[]): AvailableSource[] => [
	{ source: "mangadex" },
	...links.map(({ source }) => ({ source })),
]

export const resolveSourceExternalId = (link: SourceLink) => parseExternalId(link.source, link.url)

export const resolveMangaSource = async (
	mangaId: string,
	requested: ChapterSource,
	externalLinks: ShikimoriCandidate["externalLinks"],
) => {
	const links = getSourceLinks(externalLinks)
	const availableSources = toAvailableSources(links)
	const source = availableSources.some((s) => s.source === requested) ? requested : "mangadex"

	if (source === "mangadex") return { source, externalId: mangaId, availableSources }

	const link = links.find((l) => l.source === source)
	const externalId = link ? await resolveSourceExternalId(link) : null
	return { source, externalId: externalId || null, availableSources }
}
