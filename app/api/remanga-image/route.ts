import { createImageProxy } from "@/lib/image-proxy/create-image-proxy"

export const GET = createImageProxy({
	envHosts: ["REMANGA_IMG_URL"],
	headers: {
		Referer: "https://remanga.org/",
		Origin: "https://remanga.org",
		"Accept-Language": "en-US,en;q=0.9",
	},
})
