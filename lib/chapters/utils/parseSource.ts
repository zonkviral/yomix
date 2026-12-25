import { CHAPTER_SOURCES, type ChapterSource } from "../types"

export const parseSource = (value: string | undefined): ChapterSource =>
	CHAPTER_SOURCES.find((source) => source === value) ?? "mangadex"
