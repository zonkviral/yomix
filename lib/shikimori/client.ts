import { GraphQLClient } from "graphql-request"

const shikimoriUrl = process.env.SHIKIMORI_URL

export const shikimoriClient = new GraphQLClient(`${shikimoriUrl}/graphql`, {
    headers: {
        "Content-Type": "application/json",
        "User-Agent": "Yomix",
    },
})
