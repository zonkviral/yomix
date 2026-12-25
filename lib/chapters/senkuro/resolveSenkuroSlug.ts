import { unstable_cache } from "next/cache"

const fetchSlug = async (shortUrl: string): Promise<string> => {
	const controller = new AbortController()
	const timeout = setTimeout(() => controller.abort(), 4000)
	try {
		const res = await fetch(shortUrl, { redirect: "follow", signal: controller.signal })
		const slug = new URL(res.url).pathname.split("/").filter(Boolean).pop()
		if (!slug) throw new Error("No slug in redirect URL")
		return slug
	} finally {
		clearTimeout(timeout)
	}
}

const cachedSlug = unstable_cache(fetchSlug, ["senkuro-slug"], { revalidate: 60 * 60 * 24 * 7 })

export const resolveSenkuroSlug = async (shortUrl: string): Promise<string | null> => {
	try {
		return await cachedSlug(shortUrl)
	} catch {
		return null
	}
}
