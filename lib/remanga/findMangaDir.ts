import { apiFetchHandler } from "@/utils/apiFetchHandler"

import { REMANGA_URL } from "./constants"
import { pickMangaDir } from "./pickMangaDir"

interface SearchV2Response {
	results: { id: number; dir: string }[]
}

/** Finds the current Remanga dir for a title (it can differ from the Shikimori link). */
export const findMangaDir = async (externalId: string): Promise<string | null> => {
	const query = externalId.replace(/^<[^>]*>/, "").replace(/_+$/, "")
	const data = await apiFetchHandler<SearchV2Response>(
		`${REMANGA_URL}/api/v2/search/?query=${encodeURIComponent(query)}`,
		undefined,
		{ throwOnNotFound: true },
	)
	return pickMangaDir(data.results ?? [], externalId)
}
