import { NextRequest, NextResponse } from "next/server"

class InvalidCursorError extends Error {}

import { getChapterProvider } from "@/lib/chapters/registry"
import type { ChapterSource } from "@/lib/chapters/types"
import { getSystemLang } from "@/lib/i18n/getSystemLang"

const SOURCES: readonly string[] = ["mangadex", "remanga", "mangalib", "senkuro"]
const CURSOR = /^[A-Za-z0-9_-]{1,200}$/

const bad = (error: string) => NextResponse.json({ error }, { status: 400 })

export async function GET(req: NextRequest) {
    const p = req.nextUrl.searchParams
    const source = p.get("source")
    const id = p.get("id")
    const cursor = p.get("cursor")
    const order = p.get("order") === "asc" ? "asc" : "desc"

    if (!source || !SOURCES.includes(source)) return bad("bad source")
    if (!id || id.length > 200) return bad("bad id")
    if (cursor !== null && !CURSOR.test(cursor)) return bad("bad cursor")

    // TODO: Upstash rate limit (key by IP)
    // TODO: check (source, id) against manga_sources so this can't be used as an open proxy

    try {
        const translatedLanguage = await getSystemLang()

        const page = await getChapterProvider(source as ChapterSource).getChapterList(id, {
            cursor,
            order,
            translatedLanguage,
        })
        return NextResponse.json(page)
    } catch (e) {
        if (e instanceof InvalidCursorError) return bad("bad cursor")
        console.error("chapters route:", source, id, e)
        return NextResponse.json({ error: "upstream failed" }, { status: 502 })
    }
}
