export const CHAPTERS_QUERY = `
query fetchMangaChapters($branchId: ID!, $after: String, $orderBy: MangaChapterOrder!) {
  mangaChapters(first: 100, branchId: $branchId, after: $after, orderBy: $orderBy) {
    edges { node { id slug number volume name createdAt teamIds } }
    pageInfo { hasNextPage endCursor }
  }
}`

export const CHAPTER_QUERY = `
query fetchMangaChapter($slug: String!, $cdnQuality: String) {
  mangaChapter(slug: $slug) {
    id
    branchId
    slug
    prevSlug
    nextSlug
    name
    number
    volume
    teamIds
    pages(cdnQuality: $cdnQuality) {
      id
      number
      image {
        original { width height url }
        compress: resize(width: 700, quality: 75, format: WEBP) { width height url }
      }
    }
  }
}`

export const MANGA_QUERY = `
query fetchManga($slug: String!) {
  manga(slug: $slug) {
    id
    slug
    malId
    chapters
    titles { lang content }
    branches { id }
  }
}`
