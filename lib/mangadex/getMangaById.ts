import { apiFetchHandler } from "@/utils/apiFetchHandler"
import { BASE_URL } from "./constants"

import type { Manga, MangaResponse } from "./types"

export const getMangaById = async (
	id: string,
	retryOptions?: { throwOnNotFound?: boolean },
): Promise<Manga> => {
	const data = await apiFetchHandler<MangaResponse>(
		`${BASE_URL}/manga/${id}?includes[]=cover_art&includes[]=author&includes[]=artist`,
		undefined,
		retryOptions,
	)
	return data.data
}
