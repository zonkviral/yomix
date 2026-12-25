import type { Manga, MangaAuthorRelationship } from "./types"

const MANGADEX_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export const getAuthor = (manga: Manga) => {
	const rel = manga.relationships.find((r) => r.type === "author") as
		| MangaAuthorRelationship
		| undefined
	return rel?.attributes?.name ?? "Unknown"
}

export const getArtist = (manga: Manga) => {
	const rel = manga.relationships.find((r) => r.type === "artist") as
		| MangaAuthorRelationship
		| undefined
	return rel?.attributes?.name ?? "Unknown"
}

export const getTags = (manga: Manga) => manga.attributes.tags.map((tag) => tag.attributes.name.en)

export const isMangaDexId = (value: string) => MANGADEX_ID.test(value)
