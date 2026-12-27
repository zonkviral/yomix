import type { NormalizedChapter } from "@/lib/chapters/types"

export const getNeighbors = (
	chapters: NormalizedChapter[],
	currentId: string,
	order: "asc" | "desc",
) => {
	const index = chapters.findIndex((chapter) => chapter.id === currentId)
	if (index === -1) return { prev: null, next: null }

	const before = chapters[index - 1] ?? null
	const after = chapters[index + 1] ?? null
	return order === "asc" ? { prev: before, next: after } : { prev: after, next: before }
}
