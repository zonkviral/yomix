import { describe, expect, it } from "vitest"

import { pickMangaDir } from "./pickMangaDir"

describe("pickMangaDir", () => {
	it("returns the prefixed dir verbatim", () => {
		const results = [{ dir: "one_piece_colored" }, { dir: "<13.10.2026>one_piece_" }]
		expect(pickMangaDir(results, "one_piece_")).toBe("<13.10.2026>one_piece_")
	})

	it("ignores trailing underscores on both sides", () => {
		expect(pickMangaDir([{ dir: "sorcery-fight_" }], "sorcery-fight")).toBe("sorcery-fight_")
		expect(pickMangaDir([{ dir: "sorcery-fight" }], "sorcery-fight__")).toBe("sorcery-fight")
	})

	it("does not fall back to the first result", () => {
		expect(pickMangaDir([{ dir: "one_piece_colored" }], "one_piece_")).toBeNull()
		expect(pickMangaDir([], "one_piece_")).toBeNull()
	})
})
