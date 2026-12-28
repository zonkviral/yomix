import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl) {
	throw new Error("NEXT_PUBLIC_SUPABASE_URL is not configured")
}

if (!supabaseKey) {
	throw new Error("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY is not configured")
}

export const createClient = async () => {
	const cookieStore = await cookies()

	return createServerClient(supabaseUrl, supabaseKey, {
		cookies: {
			getAll() {
				return cookieStore.getAll()
			},
			setAll(cookiesToSet) {
				try {
					cookiesToSet.forEach(({ name, value, options }) => {
						cookieStore.set(name, value, options)
					})
				} catch (error) {
					console.error(error)
				}
			},
		},
	})
}
