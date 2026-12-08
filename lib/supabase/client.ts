import { createBrowserClient } from "@supabase/ssr"

let client: ReturnType<typeof createBrowserClient> | null = null

export const createClient = () => {
	if (client) return client

	const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
	if (!supabaseUrl) {
		throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL environment variable")
	}

	const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
	if (!supabasePublishableKey) {
		throw new Error("Missing NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY environment variable")
	}

	client = createBrowserClient(supabaseUrl, supabasePublishableKey)
	return client
}
