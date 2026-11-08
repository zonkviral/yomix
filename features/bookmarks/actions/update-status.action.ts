"use server"

import { updateTag } from "next/cache"

import { createClient } from "@/lib/supabase/server"
import { ensureBookmark } from "@/lib/supabase/ensureBookmark"
import { READ_STATUSES } from "@/lib/supabase/constants"

import { ReadStatus } from "@/lib/supabase/type"

export const updateReadStatus = async (externalId: string, status: ReadStatus) => {
    if (!READ_STATUSES.includes(status)) return { error: "Invalid status" }

    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()
    if (!user) return { error: "Not authenticated" }

    const ensured = await ensureBookmark(supabase, user.id, externalId)
    if ("error" in ensured) return { error: ensured.error }

    const now = new Date().toISOString()
    const { error } = await supabase
        .from("bookmarks")
        .update({
            read_status: status,
            completed_at: status === "completed" ? now : null,
            ...(status === "reading" ? { started_at: now } : {}),
        })
        .eq("user_id", user.id)
        .eq("manga_id", ensured.id)

    if (error) return { error: error.message }

    updateTag(`recently-added-${user.id}`) // the bookmark may be new
    updateTag(`status-counts-${user.id}`)
    updateTag(`continue-reading-${user.id}`)
    return { success: true }
}
