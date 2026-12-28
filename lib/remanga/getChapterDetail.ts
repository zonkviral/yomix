import { apiFetchHandler } from "@/utils/apiFetchHandler"
import { REMANGA_URL } from "./constants"
import type { ChapterDetail } from "./types"

export const getChapterDetail = async (chapterId: string): Promise<ChapterDetail> => {
	const data = await apiFetchHandler<ChapterDetail>(
		`${REMANGA_URL}/api/v2/titles/chapters/${chapterId}/`,
	)
	return data
}
