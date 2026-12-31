import { describe, expect, it, vi } from "vitest"

import { collectChapters } from "./collect-chapters"

import type { ChapterListPage, NormalizedChapter } from "./types"

const chapter = (id: string): NormalizedChapter => ({
	id,
	number: id,
	title: null,
	source: "mangadex",
})

const paged = (pages: string[][]) =>
	vi.fn(async (cursor: string | null): Promise<ChapterListPage> => {
		const index = cursor === null ? 0 : Number(cursor)
		return {
			chapters: pages[index].map(chapter),
			nextCursor: index + 1 < pages.length ? String(index + 1) : null,
		}
	})

describe("collectChapters", () => {
	it("follows cursors in order until the provider stops", async () => {
		const fetchPage = paged([["a", "b"], ["c"], ["d", "e"]])
		const { chapters, truncated } = await collectChapters(fetchPage)
		expect(chapters.map((c) => c.id)).toEqual(["a", "b", "c", "d", "e"])
		expect(truncated).toBe(false)
		expect(fetchPage.mock.calls.map(([cursor]) => cursor)).toEqual([null, "1", "2"])
	})

	it("drops chapters repeated across pages", async () => {
		const { chapters } = await collectChapters(
			paged([
				["a", "b"],
				["b", "c"],
			]),
		)
		expect(chapters.map((c) => c.id)).toEqual(["a", "b", "c"])
	})

	it("stops at the page cap and reports it", async () => {
		const fetchPage = paged([["a"], ["b"], ["c"], ["d"]])
		const { chapters, truncated } = await collectChapters(fetchPage, 2)
		expect(chapters.map((c) => c.id)).toEqual(["a", "b"])
		expect(truncated).toBe(true)
		expect(fetchPage).toHaveBeenCalledTimes(2)
	})

	it("treats a repeated cursor as the end instead of looping forever", async () => {
		const fetchPage = vi.fn(
			async (): Promise<ChapterListPage> => ({
				chapters: [chapter("a")],
				nextCursor: "same",
			}),
		)
		const { chapters, truncated } = await collectChapters(fetchPage)
		expect(chapters.map((c) => c.id)).toEqual(["a"])
		expect(truncated).toBe(false)
		expect(fetchPage).toHaveBeenCalledTimes(2)
	})

	it("handles an empty first page", async () => {
		const { chapters } = await collectChapters(async () => ({ chapters: [], nextCursor: null }))
		expect(chapters).toEqual([])
	})
})
