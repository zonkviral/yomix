import { cn } from "@/utils/cn"

import { ArrowDownWideNarrow, ArrowUpNarrowWide } from "lucide-react"

interface SortToggleProps {
    order: "asc" | "desc"
    onToggle: () => void
}

export const SortToggle = ({ order, onToggle }: SortToggleProps) => (
    <button
        onClick={onToggle}
        className={cn(
            "flex cursor-pointer items-center gap-1.5 rounded px-2 py-1 text-sm",
            "text-white/50 transition-colors duration-200",
            "hover:bg-secondary hover:text-white",
        )}
    >
        {order === "desc" ? (
            <ArrowDownWideNarrow className="w-3.5" />
        ) : (
            <ArrowUpNarrowWide className="w-3.5" />
        )}
        {order === "desc" ? "Новые" : "Старые"}
    </button>
)
