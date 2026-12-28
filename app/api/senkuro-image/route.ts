import { createImageProxy } from "@/lib/image-proxy/create-image-proxy"

export const GET = createImageProxy({
	envHosts: ["SENKURO_IMG_URL_ORIGINAL", "SENKURO_IMG_URL_COMPRESSED"],
})
