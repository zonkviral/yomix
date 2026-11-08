"use server"

import { updateTag } from "next/cache"

import { createClient } from "@/lib/supabase/server"
import { resolveMangaId } from "@/lib/supabase/resolveMangaId"
import { ensureBookmark } from "@/lib/supabase/ensureBookmark"
import { UUID_RE } from "@/lib/supabase/constants"

export const toggleCollectionAction = async (
    collectionId: string,
    externalId: string,
    add: boolean,
) => {
    if (!UUID_RE.test(collectionId)) return { error: "Invalid collection" }

    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()
    if (!user) return { error: "Not authenticated" }

    let mangaId: string | null
    if (add) {
        const ensured = await ensureBookmark(supabase, user.id, externalId)
        if ("error" in ensured) return { error: ensured.error }
        mangaId = ensured.id
    } else {
        mangaId = await resolveMangaId(supabase, externalId)
        if (!mangaId) return { error: "Manga not found" }
    }

    const { error } = add
        ? await supabase
              .from("collection_items")
              .upsert(
                  { collection_id: collectionId, manga_id: mangaId },
                  { onConflict: "collection_id,manga_id", ignoreDuplicates: true },
              )
        : await supabase
              .from("collection_items")
              .delete()
              .eq("collection_id", collectionId)
              .eq("manga_id", mangaId)

    if (error) return { error: error.message }

    updateTag(`collections-${user.id}`)
    if (add) {
        updateTag(`recently-added-${user.id}`)
        updateTag(`status-counts-${user.id}`)
    }
    return { success: true }
}
