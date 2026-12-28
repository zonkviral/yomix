interface Cover {
	high?: string
	low?: string
	mid?: string
}

export interface Publishers {
	cover: Cover
	dir: string
	name: string
	type: string
}

export interface SearchedManga {
	id: number
	count_chapters: number
	cover: Cover
	dir: string
	img: Cover
	rus_name: string
	main_name: string
}
interface IBranches {
	count_chapters: number
	id: number
}

interface FirstChapter {
	id: number
	tome: number
	chapter: string
}

export interface ReManga {
	another_name: string
	count_chapters: number
	id: number
	publishers: Publishers[]
	description: string
	has_anime: boolean
	branches: IBranches[]
	first_chapter: FirstChapter
	rus_name: string
	main_name: string
}

export interface RemangaResponse {
	content: ReManga
}
export interface SearchResponse {
	content: SearchedManga[]
}

export interface ChapterPage {
	id: number
	link: string
	height: number
	width: number
	count_comments: number
}

export interface Chapter {
	id: number
	index: number
	tome: number
	chapter: string
	name: string
	upload_date: string
}

export interface ImageServer {
	id: number
	name: string
	link: string
	fallback_link: string
}

export interface ChapterDetail extends Chapter {
	score: number
	is_paid: boolean
	purchase_type: number
	title_id: number
	volume_id: number | null
	branch_id: number
	price: number | null
	pub_date: string | null
	delay_pub_date: string
	is_published: boolean
	server: ImageServer
	pages: ChapterPage[][]
}
