export interface ShikimoriCandidate {
    id: string
    name: string
    score: number | null
    russian: string | null
    english: string | null
    japanese: string | null
    synonyms: string[]
    chapters: number | null
    volumes: number | null
    description: string | null
    descriptionHtml: string | null
    externalLinks: { id: string; kind: string; url: string }[]
}
