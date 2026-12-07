import { TitleInput } from "@/features/manga/service/titles"

import { ChapterSource } from "../chapters/types"

export type Profile = {
    username: string | null
    bio: string | null
    banner_url: string | null
    is_public: boolean
    avatar_type: "generated" | "upload"
    avatar_seed: string
    avatar_url: string | null
}

export type ReadStatus = "reading" | "on_hold" | "completed" | "dropped" | "plan_to_read"

export interface UserStats {
    total_chapters?: number
    total_manga_reading: number
    total_manga_completed: number
}

export interface Manga {
    id: string
    title: string
    titles?: TitleInput[]
    external_id: string
    cover_url?: string
    cached_at?: string
    author?: string
    status?: string
    total_chapters?: number | null
    reading_progress: ReadingProgress[]
}

export interface Collection {
    id: string
    name: string
    icon: string
    color: string
    is_public: boolean
    position: number
    external_ids?: string[]
    created_at: string
    updated_at: string
}

export interface ReadingProgress {
    chapter_number: number
    chapter_id: string
    page_number?: number
    read_at?: string
    updated_at?: string
    source: ChapterSource
}

export interface Bookmark {
    id: string
    read_status: ReadStatus
    score?: number
    completed_at?: string
    started_at?: string
    updated_at: string
    created_at: string
    manga: Manga
}
export interface MangaInfo {
    author: string
    artist: string
    status: string
    year: number | null
    tags: string[]
    languages: string[]
}
