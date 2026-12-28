"use client"

import { useEffect, useRef } from "react"

import { FILTER_MAP } from "../constants"

import { useReaderConfig, useReaderPlayback } from "./ReaderContext"

const SETTLE_MS = 800

const isAtCenter = (el: HTMLElement, container: HTMLElement) => {
	const center = container.getBoundingClientRect().top + container.clientHeight / 2
	const rect = el.getBoundingClientRect()
	return rect.top <= center && rect.bottom >= center
}

export const WebtoonReader = ({ pages }: { pages: string[] }) => {
	const { filter } = useReaderConfig()
	const { pageIndex, setIndex } = useReaderPlayback()
	const containerRef = useRef<HTMLDivElement>(null)
	const pageRefs = useRef<(HTMLDivElement | null)[]>([])
	const programmaticRef = useRef(false)
	const settleTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
	const prevPagesRef = useRef<string[] | null>(null)
	const prevIndexRef = useRef(pageIndex)

	useEffect(() => {
		const container = containerRef.current
		const el = pageRefs.current[pageIndex]
		const chapterChanged = prevPagesRef.current !== pages
		const distance = Math.abs(pageIndex - prevIndexRef.current)
		prevPagesRef.current = pages
		prevIndexRef.current = pageIndex

		if (!container || !el) return
		if (!chapterChanged && isAtCenter(el, container)) return

		programmaticRef.current = true
		el.scrollIntoView({
			behavior: chapterChanged || distance > 1 ? "instant" : "smooth",
			block: "start",
		})
		clearTimeout(settleTimerRef.current)
		settleTimerRef.current = setTimeout(() => {
			programmaticRef.current = false
		}, SETTLE_MS)
	}, [pageIndex, pages])

	useEffect(
		() => () => {
			clearTimeout(settleTimerRef.current)
			programmaticRef.current = false
		},
		[],
	)

	// biome-ignore lint/correctness/useExhaustiveDependencies: `pages` is the trigger: a new chapter replaces the page elements, so the observer must watch the new ones
	useEffect(() => {
		const container = containerRef.current
		if (!container) return

		const observer = new IntersectionObserver(
			(entries) => {
				if (programmaticRef.current) return
				for (const entry of entries) {
					if (!entry.isIntersecting) continue
					const index = Number((entry.target as HTMLElement).dataset.index)
					if (!Number.isNaN(index)) setIndex(index)
				}
			},
			{ root: container, rootMargin: "-50% 0px -50% 0px", threshold: 0 },
		)

		for (const el of pageRefs.current) {
			if (el) observer.observe(el)
		}
		return () => observer.disconnect()
	}, [pages, setIndex])

	return (
		<div
			ref={containerRef}
			className="h-full w-full scrollbar-none overflow-y-auto [&::-webkit-scrollbar]:hidden"
		>
			<div className="mx-auto flex max-w-2xl flex-col">
				{pages.map((url, index) => (
					<div
						key={url}
						ref={(el) => {
							pageRefs.current[index] = el
						}}
						data-index={index}
					>
						{/* biome-ignore lint/performance/noImgElement: reader controls page loading itself */}
						<img
							style={{ filter: FILTER_MAP[filter], aspectRatio: "auto 2 / 3" }}
							src={url}
							alt={`Page ${index + 1}`}
							className="block w-full"
							loading="lazy"
						/>
					</div>
				))}
			</div>
		</div>
	)
}
