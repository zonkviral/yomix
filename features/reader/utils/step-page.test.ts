import { describe, expect, it } from "vitest"

import { stepPage } from "./step-page"

describe("stepPage", () => {
	it("moves forward and back inside the chapter", () => {
		expect(stepPage(2, 1, 10)).toEqual({ index: 3, edge: null })
		expect(stepPage(2, -1, 10)).toEqual({ index: 1, edge: null })
	})

	it("reports the end only when already on the last page", () => {
		expect(stepPage(9, 1, 10)).toEqual({ index: 9, edge: "end" })
		expect(stepPage(8, 1, 10)).toEqual({ index: 9, edge: null })
	})

	it("reports the start only when already on the first page", () => {
		expect(stepPage(0, -1, 10)).toEqual({ index: 0, edge: "start" })
		expect(stepPage(1, -1, 10)).toEqual({ index: 0, edge: null })
	})

	it("clamps a two-page step instead of overshooting", () => {
		expect(stepPage(8, 2, 10)).toEqual({ index: 9, edge: null })
		expect(stepPage(1, -2, 10)).toEqual({ index: 0, edge: null })
	})

	it("treats a chapter with one page as both start and end", () => {
		expect(stepPage(0, 1, 1).edge).toBe("end")
		expect(stepPage(0, -1, 1).edge).toBe("start")
	})
})
