import { createImageProxy } from "@/lib/image-proxy/create-image-proxy"

export const GET = createImageProxy({
	hosts: ["mangadex.org"],
	hostSuffixes: [".mangadex.org", ".mangadex.network"],
	headers: { Referer: "https://mangadex.org/", Origin: "https://mangadex.org" },
})
