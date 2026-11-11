// TabChapters.tsx
"use client"

import { useCallback, useMemo, useState } from "react"

import Image from "next/image"
import Link from "next/link"

import { SectionCard } from "@/components/ui/SectionCard/SectionCard"
import { List } from "@/components/ui/List/List"
import { SortToggle } from "@/components/ui/SortToggle/SortToggle"

import { useBookmarksStore } from "@/features/bookmarks/store/bookmarks.store"

import { getChapterReadState } from "@/lib/chapters/getChapterReadState"
import type { AvailableSource, NormalizedChapter } from "@/lib/chapters/types"
import type { Manga } from "@/lib/supabase/type"

import { cn } from "@/utils/cn"
import { ChapterRow } from "../ChapterRow/ChapterRow"

export const TabChapters = ({
    mangaId,
    manga,
    activeSource,
    chapters,
    availableSources,
}: {
    mangaId: string
    manga: Manga
    activeSource: string
    chapters: NormalizedChapter[]
    availableSources: AvailableSource[]
}) => {
    const saveProgress = useBookmarksStore((s) => s.saveProgress)
    const clearProgress = useBookmarksStore((s) => s.clearProgress)

    const bookmark = useBookmarksStore((s) => s.getByExternalId(mangaId))

    const progressNumber = bookmark?.manga.reading_progress[0]?.chapter_number ?? null
    const [order, setOrder] = useState<"asc" | "desc">("desc")
    const sorted = useMemo(
        () => (order === "desc" ? chapters : [...chapters].reverse()),
        [chapters, order],
    )

    const onMark = useCallback(
        (chapter: NormalizedChapter, isCurrent: boolean) => {
            if (isCurrent) {
                clearProgress(mangaId)
                return
            }
            const n = parseFloat(chapter.number)
            if (!Number.isFinite(n)) return
            saveProgress(mangaId, chapter.id, n, 1, chapter.source, manga)
        },
        [saveProgress, clearProgress, mangaId, manga],
    )

    return (
        <div className="mt-4 flex gap-2">
            <SectionCard title="Источники:" className="h-fit px-0">
                <List
                    items={availableSources}
                    className="mx-2 mt-1 flex flex-col items-stretch gap-2"
                    listClassName="flex gap-2"
                    renderItem={(item) => (
                        <Link
                            key={item.source}
                            href={`?tab=chapters&source=${item.source}`}
                            scroll={false}
                            className={cn(
                                "flex grow items-center rounded px-2 py-1.5 text-white capitalize transition hover:bg-rose-900",
                                item.source === activeSource && "bg-rose-900",
                            )}
                        >
                            <div
                                className={cn(
                                    "relative h-6 w-6 overflow-hidden rounded",
                                    item.source === "remanga" && "bg-white p-px",
                                )}
                            >
                                <Image
                                    className={cn(
                                        "object-contain",
                                        item.source === "remanga" && "p-px",
                                    )}
                                    src={`/source-icons/${item.source}.svg`}
                                    alt={item.source}
                                    fill
                                    unoptimized
                                />
                            </div>
                            <span className="ml-2 text-base">{item.source}</span>
                        </Link>
                    )}
                />
            </SectionCard>
            <SectionCard
                className="grow px-0 pt-2.5"
                title="Главы:"
                action={
                    <div className="flex gap-2">
                        <SortToggle
                            order={order}
                            onToggle={() => setOrder((o) => (o === "desc" ? "asc" : "desc"))}
                        />
                    </div>
                }
            >
                <List
                    items={sorted}
                    className="mt-1 flex flex-col gap-0.5"
                    renderItem={(item) => {
                        const { isCurrent, isRead } = getChapterReadState(
                            parseFloat(item.number),
                            progressNumber,
                        )
                        return (
                            <ChapterRow
                                key={item.id}
                                chapter={item}
                                mangaId={mangaId}
                                state={isCurrent ? "current" : isRead ? "read" : "unread"}
                                onMark={onMark}
                            />
                        )
                    }}
                />
            </SectionCard>
        </div>
    )
}
