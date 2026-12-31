import { Circle } from "lucide-react"

import { DetailsTable } from "@/components/ui/DetailsTable/DetailsTable"
import { List } from "@/components/ui/List/List"
import { SectionCard } from "@/components/ui/SectionCard/SectionCard"
import { cn } from "@/utils/cn"

interface MangaOverviewProps {
	description: string
	tableData: {
		label: string
		value: string | number | React.ReactNode[] | null
	}[]
}

export const MangaOverview = ({ description, tableData }: MangaOverviewProps) => {
	return (
		<div className="mt-4 grid grid-cols-1 gap-3 xl:grid-cols-[1fr_1fr]">
			<div className="flex flex-col gap-3">
				<SectionCard title="Описание">
					<div className="mt-4 text-sm leading-relaxed text-gray-300 xl:text-xl 3xl:text-3xl">
						<p>{description}</p>
					</div>
				</SectionCard>
				<SectionCard title="Информация">
					<DetailsTable data={tableData} />
				</SectionCard>
			</div>
		</div>
	)
}
