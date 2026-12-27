import { useCallback, useEffect, useRef, useState } from "react"

import type { ReadingMode } from "../components/ReaderContext"
import { stepPage } from "../utils/step-page"

type EdgeHandlers = {
	onAtEnd?: () => void
	onAtStart?: () => void
}

export const useReaderNavigation = (
	totalPages: number,
	mode: ReadingMode,
	handlers?: EdgeHandlers,
	initialIndex = 0,
) => {
	const [pageIndex, setPageIndex] = useState(initialIndex)
	const pageIndexRef = useRef(initialIndex)
	const handlersRef = useRef<EdgeHandlers | undefined>(handlers)

	useEffect(() => {
		handlersRef.current = handlers
	}, [handlers])

	const commit = useCallback((index: number) => {
		pageIndexRef.current = index
		setPageIndex(index)
	}, [])

	const setIndex = useCallback(
		(i: number) => commit(Math.max(0, Math.min(i, totalPages - 1))),
		[commit, totalPages],
	)

	const setRawIndex = commit

	const step = mode === "book" ? 2 : 1

	const move = useCallback(
		(delta: number) => {
			const result = stepPage(pageIndexRef.current, delta, totalPages)
			if (result.edge === "end") handlersRef.current?.onAtEnd?.()
			else if (result.edge === "start") handlersRef.current?.onAtStart?.()
			else commit(result.index)
		},
		[commit, totalPages],
	)

	const next = useCallback(() => move(step), [move, step])
	const prev = useCallback(() => move(-step), [move, step])

	return { pageIndex, setIndex, setRawIndex, next, prev }
}
