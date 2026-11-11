"use client"

import { Bookmark, Eye, EyeOff } from "lucide-react"

import { cn } from "@/utils/cn"

interface ChapterReadIconProps {
    isCurrent: boolean
    isRead: boolean
    onClick: () => void
    className?: string
}

export const ChapterReadIcon = ({
    isCurrent,
    isRead,
    onClick,
    className,
}: ChapterReadIconProps) => (
    <button
        type="button"
        onClick={onClick}
        title={isCurrent ? "Текущая глава" : isRead ? "Прочитано" : "Отметить прочитанным"}
        className="shrink-0 p-1"
    >
        {isCurrent ? (
            <Bookmark className={cn("fill-rose-700 stroke-0", className)} />
        ) : isRead ? (
            <Eye className={cn("text-neutral-500 hover:text-neutral-300", className)} />
        ) : (
            <EyeOff className={cn("text-neutral-400 hover:text-neutral-200", className)} />
        )}
    </button>
)
