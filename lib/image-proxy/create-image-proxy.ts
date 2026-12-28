const USER_AGENT =
	"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"

type ImageProxyOptions = {
	/** Exact hostnames, e.g. "mangadex.org" */
	hosts?: string[]
	/** Hostname suffixes, e.g. ".mangadex.network" */
	hostSuffixes?: string[]
	/** Names of env vars holding a URL whose hostname is allowed */
	envHosts?: string[]
	/** Extra upstream request headers (Referer, Origin, ...) */
	headers?: Record<string, string>
}

export const createImageProxy = ({
	hosts = [],
	hostSuffixes = [],
	envHosts = [],
	headers = {},
}: ImageProxyOptions) => {
	// Resolved on the first request, not at import, so `next build` never needs the env vars
	let allowedHosts: Set<string> | undefined

	const isAllowed = (hostname: string) => {
		allowedHosts ??= new Set([
			...hosts,
			...envHosts.flatMap((name) => {
				const value = process.env[name]
				return value ? [new URL(value).hostname] : []
			}),
		])
		return (
			allowedHosts.has(hostname) || hostSuffixes.some((suffix) => hostname.endsWith(suffix))
		)
	}

	return async (req: Request) => {
		const raw = new URL(req.url).searchParams.get("url")
		const target = raw ? URL.parse(raw) : null

		if (!target) return new Response("Invalid url", { status: 400 })
		if (target.protocol !== "https:" || !isAllowed(target.hostname)) {
			return new Response("Forbidden", { status: 403 })
		}

		try {
			const res = await fetch(target, {
				redirect: "error",
				signal: AbortSignal.timeout(10_000),
				headers: {
					"User-Agent": USER_AGENT,
					Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
					...headers,
				},
			})

			if (!res.ok)
				return new Response(`Upstream error: ${res.status}`, { status: res.status })

			const contentType = res.headers.get("Content-Type") ?? ""
			if (!contentType.startsWith("image/")) {
				return new Response("Upstream returned non-image content", { status: 502 })
			}

			return new Response(res.body, {
				headers: {
					"Content-Type": contentType,
					"Cache-Control": "public, max-age=31536000, immutable",
					"X-Content-Type-Options": "nosniff",
				},
			})
		} catch {
			return new Response("Failed to fetch image", { status: 502 })
		}
	}
}
