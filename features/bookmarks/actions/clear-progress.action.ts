"use server"

import { updateTag } from "next/cache"
import { resolveMangaId } from "@/lib/supabase/resolveMangaId"
import { createClient } from "@/lib/supabase/server"

export const clearProgress = async (externalId: string) => {
	const supabase = await createClient()
	const {
		data: { user },
	} = await supabase.auth.getUser()
	if (!user) return { error: "Not authenticated" }

	const mangaId = await resolveMangaId(supabase, externalId)
	if (!mangaId) return { error: "Manga not found" }

	const { error } = await supabase
		.from("reading_progress")
		.delete()
		.eq("user_id", user.id)
		.eq("manga_id", mangaId)
	if (error) return { error: error.message }

	updateTag(`continue-reading-${user.id}`)
	return { success: true }
}
