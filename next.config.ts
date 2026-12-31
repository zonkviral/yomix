import type { NextConfig } from "next"

const getUrl = (name: string) => {
	const value = process.env[name]
	if (!value) throw new Error(`Missing required environment variable: ${name}`)
	return new URL(value)
}

const uploadUrl = getUrl("MANGADEX_UPLOADS_URL")
const baseUrl = getUrl("MANGADEX_BASE_URL")

const remangaUrl = getUrl("REMANGA_URL")
const remangaImgUrl = getUrl("REMANGA_IMG_URL")

const supabaseUrl = getUrl("NEXT_PUBLIC_SUPABASE_URL")

const senkuroUrl = getUrl("SENKURO_URL")
const senkuroImgUrlOriginal = getUrl("SENKURO_IMG_URL_ORIGINAL")
const senkuroImgUrlCompressed = getUrl("SENKURO_IMG_URL_COMPRESSED")

const nextConfig: NextConfig = {
	allowedDevOrigins: ["192.168.1.22"],
	images: {
		localPatterns: [{ pathname: "/**" }],
		remotePatterns: [
			{ protocol: "https", hostname: "api.dicebear.com" },
			{
				protocol: "https",
				hostname: supabaseUrl.hostname,
				pathname: "/storage/v1/object/public/avatars/**",
			},
			{
				protocol: "https",
				hostname: baseUrl.hostname,
			},
			{ hostname: "flagcdn.com" },
			{ hostname: "*.mangadex.network" },
			{ hostname: uploadUrl.hostname },
			{ hostname: remangaUrl.hostname },
			{ hostname: remangaImgUrl.hostname },
			{ hostname: senkuroUrl.hostname },
			{ hostname: senkuroImgUrlOriginal.hostname },
			{ hostname: senkuroImgUrlCompressed.hostname },
		],
	},
	poweredByHeader: false,
}

export default nextConfig
