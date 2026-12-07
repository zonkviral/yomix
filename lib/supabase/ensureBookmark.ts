import "server-only"

import type { SupabaseClient } from "@supabase/supabase-js"

import { ensureManga } from "@/features/manga/action/ensure-manga.action"

export const ensureBookmark = async (
    supabase: SupabaseClient,
    userId: string,
    externalId: string,
) => {
    const manga = await ensureManga(externalId)
    if ("error" in manga) return { error: manga.error }

    const { error } = await supabase
        .from("bookmarks")
        .upsert(
            { user_id: userId, manga_id: manga.id },
            { onConflict: "user_id,manga_id", ignoreDuplicates: true },
        )
    if (error) return { error: error.message }

    return { id: manga.id }
}
