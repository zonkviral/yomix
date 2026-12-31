const normalizeDir = (dir: string) => dir.replace(/^<[^>]*>/, "").replace(/_+$/, "")

export const pickMangaDir = (results: { dir: string }[], externalId: string): string | null => {
	const target = normalizeDir(externalId)
	return results.find((r) => normalizeDir(r.dir) === target)?.dir ?? null
}
