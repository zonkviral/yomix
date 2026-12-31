import { findMangaDir } from "./findMangaDir"
import { getMangaByName } from "./getMangaByName"
import type { ReManga } from "./types"

export const resolveManga = async (slug: string): Promise<ReManga | null> => {
	const direct = await getMangaByName(slug)
	if (direct) return direct
	const dir = await findMangaDir(slug)
	return dir ? getMangaByName(dir) : null
}
