import Link from "next/link"

import { memo } from "react"

import { ChapterReadIcon } from "@/components/ui/ChapterReadIcon/ChapterReadIcon"

import { NormalizedChapter } from "@/lib/chapters/types"

import { formatDate } from "@/utils/formatDate"
import { isNewRelease } from "@/utils/isNewRelease"

import { LoaderCircle } from "lucide-react"

type ReadState = "current" | "read" | "unread"

export const ChapterRow = memo(function ChapterRow({
    chapter,
    mangaId,
    state,
    onMark,
    ready,
}: {
    chapter: NormalizedChapter
    mangaId: string
    state: ReadState
    onMark: (chapter: NormalizedChapter, isCurrent: boolean) => void
    ready: boolean
}) {
    return (
        <div className="flex items-center gap-1 rounded px-2 transition hover:bg-rose-900/20">
            {ready ? (
                <ChapterReadIcon
                    isCurrent={state === "current"}
                    isRead={state === "read"}
                    className="w-4"
                    onClick={() => onMark(chapter, state === "current")}
                />
            ) : (
                <LoaderCircle className="w-4 animate-spin text-neutral-500" />
            )}
            <Link
                href={`/manga/${mangaId}/chapter/${encodeURIComponent(chapter.id)}?source=${chapter.source}`}
                className="grid flex-1 grid-cols-[3.5rem_1fr_10rem_4rem] items-center gap-x-3 py-2 pr-2 text-sm text-gray-300 hover:text-gray-200"
            >
                <span className="tabular-nums">{chapter.number}</span>
                <span className="truncate italic">{chapter.title}</span>
                {chapter.publishedAt && (
                    <>
                        <span className="text-right text-gray-400 tabular-nums">
                            {formatDate(chapter.publishedAt)}
                        </span>
                        <span className="text-center">
                            {isNewRelease(chapter.publishedAt, 3) && (
                                <span className="rounded bg-rose-900 px-1.5 py-0.5 font-sans text-xs font-medium text-gray-100 uppercase">
                                    Новая
                                </span>
                            )}
                        </span>
                    </>
                )}
            </Link>
        </div>
    )
})
