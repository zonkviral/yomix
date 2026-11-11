import { parseExternalId } from "./utils/parseExternalId"

import type { ShikimoriCandidate } from "../shikimori/types"
import type { AvailableSource, ChapterSource } from "./types"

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
