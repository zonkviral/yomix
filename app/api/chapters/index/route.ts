import { unstable_rethrow } from "next/navigation"
import { type NextRequest, NextResponse } from "next/server"

import { getChapterIndex } from "@/lib/chapters/get-chapter-index"
import { resolveChapterRequest } from "../resolve-request"

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET(req: NextRequest) {
	// TODO: Upstash rate limit (key by IP)

	try {
		const resolved = await resolveChapterRequest(req.nextUrl.searchParams)
		if (!resolved.ok) return fail(resolved.error, resolved.status)

		return NextResponse.json(
			await getChapterIndex(resolved.source, resolved.externalId, resolved.lang),
		)
	} catch (error) {
		const p = req.nextUrl.searchParams
		console.error("chapter index route:", p.get("source"), p.get("mangaId"), error)
		unstable_rethrow(error)
		console.error("chapter index route:", error)
		return fail("upstream failed", 502)
	}
}
