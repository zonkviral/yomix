import Image from "next/image"
import Link from "next/link"

import { SectionCard } from "@/components/ui/SectionCard/SectionCard"
import { List } from "@/components/ui/List/List"

import type { AvailableSource, ChapterSource } from "@/lib/chapters/types"

import { cn } from "@/utils/cn"

export const ChapterSourceList = ({
    availableSources,
    activeSource,
}: {
    availableSources: AvailableSource[]
    activeSource: ChapterSource
}) => (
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
                            className={cn("object-contain", item.source === "remanga" && "p-px")}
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
)
