export const resolveSenkuroSlug = async (
    shortUrl: string,
    timeoutMs = 4000,
): Promise<string | null> => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), timeoutMs)
    try {
        const res = await fetch(shortUrl, { redirect: "follow", signal: controller.signal })
        console.log("resolveSenkuroSlug", res.url)
        return new URL(res.url).pathname.split("/").filter(Boolean).pop() ?? ""
    } catch {
        return ""
    } finally {
        clearTimeout(timeout)
    }
}
