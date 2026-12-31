export interface SenkuroChapter {
	id: string
	slug: string
	number: string
	volume: string | null
	name: string | null
	createdAt: string
	teamIds: string[]
}
interface SenkuroImageDetails {
	height: number
	width: number
	url: string
}
interface SenkuroImage {
	compress: SenkuroImageDetails
	original: SenkuroImageDetails
}

interface SenkuroChapterPages {
	id: string
	number: string
	image: SenkuroImage
}

export interface SenkuroChapterDetails extends Omit<SenkuroChapter, "createdAt"> {
	prevSlug: string | null
	nextSlug: string | null
	pages: SenkuroChapterPages[]
}
