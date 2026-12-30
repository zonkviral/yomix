interface Branches {
	created_at: string
	id: number
}

export interface Chapter {
	id: number
	index: number
	item_number: number
	volume: string
	number: string
	name: string
	branches: Branches[]
}

interface ChapterPages {
	chapter_id: number
	created_at: string
	height: number
	id: number
	image: string
	ratio: string
	slug: number
	updated_at: string
	url: string
	width: number
}

export interface ChapterDetails {
	id: number
	manga_id: number
	name: string
	number: string
	pages: ChapterPages[]
}
