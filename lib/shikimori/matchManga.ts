import Fuse, { IFuseOptions } from "fuse.js"

import type { ShikimoriCandidate } from "./types"

const fuseOptions: IFuseOptions<ShikimoriCandidate> = {
    keys: [
        { name: "russian", weight: 2 },
        { name: "english", weight: 2 },
        { name: "name", weight: 1.5 },
        { name: "synonyms", weight: 1 },
    ],
    includeScore: true,
    threshold: 0.4,
    ignoreLocation: true,
}

const AUTO_ACCEPT_SCORE = 0.2

export const findBestMatch = (
    candidates: ShikimoriCandidate[],
    searchTitle: string,
): ShikimoriCandidate | null => {
    if (candidates.length === 0) return null

    const [best] = new Fuse(candidates, fuseOptions).search(searchTitle)
    if (!best || best.score === undefined || best.score > AUTO_ACCEPT_SCORE) return null

    return best.item
}
