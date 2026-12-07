export const toRemangaSlug = (externalId: string): string => `${externalId.replace(/_+$/, "")}_`
