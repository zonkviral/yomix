import { gql } from "graphql-request"

export const FIND_MANGA_QUERY = gql`
    query FindManga($search: String!) {
        mangas(search: $search, kind: "manga,manhua,manhwa", limit: 5) {
            id
            name
            score
            russian
            english
            japanese
            synonyms
            chapters
            volumes
            description
            descriptionHtml
            externalLinks {
                id
                kind
                url
            }
        }
    }
`
