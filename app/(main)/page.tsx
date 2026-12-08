import { SWRConfig } from "swr"
import { getMangaListAction } from "@/actions/getMangaList.action"
import { NewestList } from "./_components/Newest/Newest"
import { PopularList } from "./_components/PopularList/PopularList"

const HomePage = async () => {
	const initialData = await getMangaListAction(0)

	return (
		<SWRConfig
			value={{
				fallback: {
					"manga-list-0": initialData,
				},
			}}
		>
			<PopularList />
			<NewestList />
		</SWRConfig>
	)
}

export default HomePage
