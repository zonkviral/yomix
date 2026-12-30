import { createImageProxy } from "@/lib/image-proxy/create-image-proxy"

export const GET = createImageProxy({
	envHosts: ["MANGALIB_IMG_URL"],
	headers: { Referer: "https://mangalib.me/", Origin: "https://mangalib.me" },
})
