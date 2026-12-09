const ALLOWED_HOSTS = new Set(
	[process.env.REMANGA_IMG_URL].flatMap((value) => (value ? [new URL(value).hostname] : [])),
)

export const GET = async (req: Request) => {
	const url = new URL(req.url).searchParams.get("url")
	const target = url ? URL.parse(url) : null

	if (!target) return new Response("Invalid url", { status: 400 })
	if (target.protocol !== "https:" || !ALLOWED_HOSTS.has(target.hostname)) {
		return new Response("Forbidden", { status: 403 })
	}

	try {
		const res = await fetch(target, {
			redirect: "error",
			headers: {
				Referer: "https://remanga.org/",
				Origin: "https://remanga.org",
				"User-Agent":
					"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
				Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
				"Accept-Language": "en-US,en;q=0.9",
			},
		})

		if (!res.ok) return new Response(`Upstream error: ${res.status}`, { status: res.status })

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
