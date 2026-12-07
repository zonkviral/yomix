export const getChapterReadState = (chapterNumber: number, progressNumber: number | null) => {
    if (progressNumber === null || Number.isNaN(chapterNumber))
        return { isCurrent: false, isRead: false }
    return { isCurrent: progressNumber === chapterNumber, isRead: progressNumber > chapterNumber }
}
