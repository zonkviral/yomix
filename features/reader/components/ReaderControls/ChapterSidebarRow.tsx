import { Bookmark, Eye, EyeOff } from "lucide-react"

import { memo } from "react"

export type SidebarChapterState = "current" | "read" | "unread"

interface ChapterSidebarRowProps {
	id: string
	label: string
	state: SidebarChapterState
	isActive: boolean
	disabled: boolean
	onSelect: (chapterId: string) => void
	centerRef?: (el: HTMLButtonElement | null) => void
}

export const ChapterSidebarRow = memo(function ChapterSidebarRow({
	id,
	label,
	state,
	isActive,
	disabled,
	onSelect,
	centerRef,
}: ChapterSidebarRowProps) {
	return (
		<div
			className={`flex px-1 py-1.5 hover:bg-neutral-800 hover:text-white ${isActive ? "bg-neutral-800 text-white" : ""}`}
		>
			<button type="button">
				{state === "current" ? (
					<Bookmark className="mx-2 w-4 fill-rose-700 stroke-0" />
				) : state === "read" ? (
					<Eye className="mx-2 w-4 text-neutral-700 hover:text-neutral-200" />
				) : (
					<EyeOff className="mx-2 w-4 text-neutral-400 hover:text-neutral-200" />
				)}
			</button>
			<button
				ref={centerRef}
				type="button"
				disabled={disabled}
				onClick={() => onSelect(id)}
				className="flex w-full p-1 text-left text-sm text-white/60 transition-colors duration-150 hover:underline disabled:opacity-50"
			>
				{label}
			</button>
		</div>
	)
})
