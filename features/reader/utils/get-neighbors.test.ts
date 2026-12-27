import { describe, expect, it } from "vitest"

import type { NormalizedChapter } from "@/lib/chapters/types"
import { getNeighbors } from "./get-neighbors"

const chapter = (id: string): NormalizedChapter => ({
	id,
	number: id,
	title: null,
	source: "mangadex",
})

const ids = (list: string[]) => list.map(chapter)

describe("getNeighbors", () => {
	it("ascending list: prev is the one before, next is the one after", () => {
		const { prev, next } = getNeighbors(ids(["1", "2", "3"]), "2", "asc")
		expect(prev?.id).toBe("1")
		expect(next?.id).toBe("3")
	})

	it("descending list: next is the one before in the list (the newer chapter)", () => {
		const { prev, next } = getNeighbors(ids(["3", "2", "1"]), "2", "desc")
		expect(prev?.id).toBe("1")
		expect(next?.id).toBe("3")
	})

	it("has no prev at the first chapter and no next at the last", () => {
		expect(getNeighbors(ids(["1", "2", "3"]), "1", "asc").prev).toBeNull()
		expect(getNeighbors(ids(["1", "2", "3"]), "3", "asc").next).toBeNull()
		expect(getNeighbors(ids(["3", "2", "1"]), "3", "desc").next).toBeNull()
		expect(getNeighbors(ids(["3", "2", "1"]), "1", "desc").prev).toBeNull()
	})

	it("returns nulls when the current chapter is not loaded yet", () => {
		expect(getNeighbors(ids(["1", "2"]), "99", "asc")).toEqual({ prev: null, next: null })
	})

	it("returns nulls for an empty list", () => {
		expect(getNeighbors([], "1", "desc")).toEqual({ prev: null, next: null })
	})
})
