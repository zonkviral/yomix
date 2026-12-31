import { unstable_rethrow } from "next/navigation"
import { type NextRequest, NextResponse } from "next/server"

import { InvalidCursorError } from "@/lib/chapters/errors"
import { getChapterProvider } from "@/lib/chapters/registry"
import { resolveChapterRequest } from "./resolve-request"

const CURSOR = /^[A-Za-z0-9_-]{1,200}$/

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function GET(req: NextRequest) {
	const params = req.nextUrl.searchParams
	const cursor = params.get("cursor")
	const order = params.get("order") === "asc" ? "asc" : "desc"

	if (cursor !== null && !CURSOR.test(cursor)) return fail("bad cursor")

	// TODO: Upstash rate limit (key by IP)

	try {
		const resolved = await resolveChapterRequest(params)
		if (!resolved.ok) return fail(resolved.error, resolved.status)

		const page = await getChapterProvider(resolved.source).getChapterList(resolved.externalId, {
			cursor,
			order,
			translatedLanguage: resolved.lang,
		})
		return NextResponse.json(page)
	} catch (e) {
		unstable_rethrow(e)
		if (e instanceof InvalidCursorError) return fail("bad cursor")
		console.error("chapters route:", params.get("source"), params.get("mangaId"), e)
		return fail("upstream failed", 502)
	}
}
