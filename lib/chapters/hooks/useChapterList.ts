"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { ChapterListPage, ChapterSource, NormalizedChapter } from "@/lib/chapters/types"

type WirePage = {
	chapters: (Omit<NormalizedChapter, "publishedAt"> & { publishedAt?: string })[]
	nextCursor: string | null
}

const revive = (page: WirePage): ChapterListPage => ({
	nextCursor: page.nextCursor,
	chapters: page.chapters.map((c) => ({
		...c,
		publishedAt: c.publishedAt ? new Date(c.publishedAt) : undefined,
	})),
})

interface Options {
	mangaId: string
	source: ChapterSource
	order: "asc" | "desc"
	enabled: boolean
	initial?: ChapterListPage | null
}

export const useChapterList = ({ mangaId, source, order, enabled, initial }: Options) => {
	const [chapters, setChapters] = useState<NormalizedChapter[]>(initial?.chapters ?? [])
	const [hasMore, setHasMore] = useState(
		enabled && (initial ? initial.nextCursor !== null : true),
	)

	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const cursorRef = useRef<string | null>(initial?.nextCursor ?? null)
	const busyRef = useRef(false)
	const abortRef = useRef<AbortController | null>(null)
	const sentinelRef = useRef<HTMLDivElement | null>(null)

	const loadMore = useCallback(async () => {
		if (!enabled || busyRef.current) return
		busyRef.current = true
		setLoading(true)
		setError(null)

		const controller = new AbortController()
		abortRef.current = controller

		try {
			const query = new URLSearchParams({ mangaId, source, order })
			if (cursorRef.current) query.set("cursor", cursorRef.current)

			const res = await fetch(`/api/chapters?${query}`, { signal: controller.signal })
			if (!res.ok) throw new Error(`HTTP ${res.status}`)

			const page = revive(await res.json())
			cursorRef.current = page.nextCursor
			setHasMore(page.nextCursor !== null)
			setChapters((prev) => {
				const byId = new Map(prev.map((c) => [c.id, c]))
				for (const c of page.chapters) byId.set(c.id, c)
				return [...byId.values()]
			})
		} catch (e) {
			if (e instanceof DOMException && e.name === "AbortError") return
			setError(e instanceof Error ? e.message : "failed")
		} finally {
			if (!controller.signal.aborted) {
				busyRef.current = false
				setLoading(false)
			}
		}
	}, [source, mangaId, enabled, order])

	useEffect(() => {
		if (!initial) void loadMore()
		return () => {
			abortRef.current?.abort()
			busyRef.current = false // needed for StrictMode's
		}
	}, [initial, loadMore])

	useEffect(() => {
		const el = sentinelRef.current
		if (!el || !hasMore || error) return

		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) void loadMore()
			},
			{ rootMargin: "400px" },
		)
		io.observe(el)
		return () => io.disconnect()
	}, [hasMore, error, loadMore])

	return { chapters, hasMore, loading, error, loadMore, sentinelRef }
}
