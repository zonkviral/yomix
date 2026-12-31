import { ApiError, apiFetchHandler } from "@/utils/apiFetchHandler"

import { REMANGA_URL } from "./constants"

import type { ReManga } from "./types"

export const getMangaByName = async (slug: string): Promise<ReManga | null> => {
	try {
		return await apiFetchHandler<ReManga>(
			`${REMANGA_URL}/api/v2/titles/${encodeURIComponent(slug)}/`,
			undefined,
			{ throwOnNotFound: true },
		)
	} catch (e) {
		if (e instanceof ApiError && e.status === 404) return null
		throw new Error(`Failed to fetch manga by name: ${slug}`, { cause: e })
	}
}
