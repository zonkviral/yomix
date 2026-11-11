import Link from "next/link"

import { useBookmarksStore } from "@/features/bookmarks/store/bookmarks.store"
import { getProgress } from "@/features/bookmarks/utils/helpers"
import { useBookmarkView } from "@/features/bookmarks/hooks/useBookmarkView"

import { cn } from "@/utils/cn"

import { Play } from "lucide-react"

export const ReadButton = ({
    mangaId,
    startChapterId,
}: {
    mangaId: string
    startChapterId?: string
}) => {
    const bookmark = useBookmarksStore((s) => s.getByExternalId(mangaId))
    const progress = getProgress(bookmark)
    const { ready } = useBookmarkView(mangaId, bookmark)

    if (!ready) {
        return <div className="h-12 w-44 animate-pulse rounded-xl bg-neutral-800" />
    }

    const hasProgress = Boolean(progress?.chapter_id)

    const href = hasProgress
        ? `/manga/${mangaId}/chapter/${progress?.chapter_id}?page=${Math.max(1, progress?.page_number ?? 1)}`
        : startChapterId
          ? `/manga/${mangaId}/chapter/${startChapterId}?page=1`
          : `/manga/${mangaId}?tab=chapters`

    const label = hasProgress ? "Продолжить" : "Читать с начала"
    const subLabel = hasProgress ? `Глава ${progress?.chapter_number ?? 1}` : "Глава 1"

    const primaryClass = cn(
        "flex items-center gap-3 rounded-xl bg-rose-900 px-4 py-2 shadow-md shadow-rose-900/50",
        "transition hover:bg-rose-800 hover:shadow-lg hover:shadow-rose-900/70",
    )

    return (
        <Link href={href} className={primaryClass}>
            <Play className="w-5 fill-amber-50" />
            <div className="flex flex-col items-start">
                <span>{label}</span>
                <span className="text-sm text-amber-50/80">{subLabel}</span>
            </div>
        </Link>
    )
}
