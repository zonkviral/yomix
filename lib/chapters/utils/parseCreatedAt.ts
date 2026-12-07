export const parseCreatedAt = (v: string) => new Date(/[zZ]$|[+-]\d\d:\d\d$/.test(v) ? v : `${v}Z`)
