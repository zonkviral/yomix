"use client"

import { useParams } from "next/navigation"
import { ErrorView } from "@/components/ui/ErrorView/ErrorView"

const ChapterError = ({ retry }: { retry: () => void }) => {
	const { mangaId } = useParams<{ mangaId: string }>()

	return (
		<ErrorView
			variant="full"
			message="Не удалось загрузить главу"
			onRetry={retry}
			retryLabel="Повторить"
			secondaryAction={
				mangaId
					? { href: `/manga/${mangaId}?tab=chapters`, label: "К списку глав" }
					: undefined
			}
		/>
	)
}
export default ChapterError
