"use server"

import { updateTag } from "next/cache"

import { createClient } from "@/lib/supabase/server"
import { resolveMangaId } from "@/lib/supabase/resolveMangaId"
import { ensureBookmark } from "@/lib/supabase/ensureBookmark"
import { CHAPTER_SOURCES } from "@/lib/supabase/constants"

import type { ChapterSource } from "@/lib/chapters/types"

type ProgressPayload = {
    externalId: string
    chapterId: string
    chapterNumber: number
    pageNumber: number
    source: ChapterSource
    markRead?: boolean
}

const isValid = (p: ProgressPayload) =>
    CHAPTER_SOURCES.includes(p.source) &&
    typeof p.chapterId === "string" &&
    p.chapterId.length > 0 &&
    p.chapterId.length <= 200 &&
    Number.isFinite(p.chapterNumber) &&
    p.chapterNumber >= 0 &&
    p.chapterNumber <= 100000 &&
    Number.isInteger(p.pageNumber) &&
    p.pageNumber >= 0 &&
    p.pageNumber <= 10000

export const saveProgress = async (payload: ProgressPayload) => {
    if (!isValid(payload)) return { error: "Invalid progress" }

    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()
    if (!user) return { error: "Not authenticated" }

    let mangaId: string | null
    if (payload.markRead) {
        const ensured = await ensureBookmark(supabase, user.id, payload.externalId)
        if ("error" in ensured) return { error: ensured.error }
        mangaId = ensured.id
    } else {
        mangaId = await resolveMangaId(supabase, payload.externalId)
        if (!mangaId) return { error: "Manga not found" }
    }

    const { error } = await supabase.from("reading_progress").upsert(
        {
            user_id: user.id,
            manga_id: mangaId,
            source: payload.source,
            chapter_id: payload.chapterId,
            chapter_number: payload.chapterNumber,
            page_number: payload.pageNumber,
        },
        { onConflict: "user_id,manga_id" },
    )
    if (error) return { error: error.message }

    updateTag(`continue-reading-${user.id}`)
    if (payload.markRead) {
        updateTag(`recently-added-${user.id}`)
        updateTag(`status-counts-${user.id}`)
    }
    return { success: true }
}
