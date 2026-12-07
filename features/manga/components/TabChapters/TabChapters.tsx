"use client"

import { useState } from "react"

import { SectionCard } from "@/components/ui/SectionCard/SectionCard"
import { SortToggle } from "@/components/ui/SortToggle/SortToggle"

import type { AvailableSource, ChapterPage, ChapterSource } from "@/lib/chapters/types"
import type { Manga } from "@/lib/supabase/type"

import { ChapterSourceList } from "../ChapterSourceList/ChapterSourceList"
import { ChapterListBody } from "../ChapterListBody/ChapterListBody"

export const TabChapters = ({
    mangaId,
    manga,
    activeSource,
    activeExternalId,
    initialPage,
    availableSources,
}: {
    mangaId: string
    manga: Manga
    activeSource: ChapterSource
    activeExternalId: string | null
    initialPage: ChapterPage
    availableSources: AvailableSource[]
}) => {
    const [order, setOrder] = useState<"asc" | "desc">("desc")

    return (
        <div className="mt-4 flex gap-2">
            <ChapterSourceList availableSources={availableSources} activeSource={activeSource} />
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
                <ChapterListBody
                    key={`${activeSource}:${activeExternalId}:${order}`}
                    mangaId={mangaId}
                    manga={manga}
                    source={activeSource}
                    externalId={activeExternalId}
                    order={order}
                    initial={order === "desc" ? initialPage : null}
                />
            </SectionCard>
        </div>
    )
}
