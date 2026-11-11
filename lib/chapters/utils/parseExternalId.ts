import { resolveSenkuroSlug } from "../senkuro/resolveSenkuroSlug"
import { ChapterSource } from "../types"

export const parseExternalId = async (
    source: ChapterSource | undefined,
    url: string,
): Promise<string | null> => {
    try {
        if (source === "senkuro") {
            return await resolveSenkuroSlug(url)
        }
        return new URL(url).pathname.split("/").filter(Boolean).pop() ?? null
    } catch {
        return null
    }
}
