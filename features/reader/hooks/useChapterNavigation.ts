import { useReaderChapters, useReaderConfig, useReaderPlayback } from "../components/ReaderContext"

export const useChapterNavigation = () => {
	const { switchChapter } = useReaderConfig()
	const { prevChapter, nextChapter } = useReaderChapters()
	const { chapterLoading } = useReaderPlayback()

	return {
		goNext: nextChapter ? () => switchChapter(nextChapter.id) : null,
		goPrev: prevChapter ? () => switchChapter(prevChapter.id) : null,
		nextChapter,
		prevChapter,
		chapterLoading,
	}
}
