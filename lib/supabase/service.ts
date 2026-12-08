import "server-only"
import { createClient } from "@supabase/supabase-js"

export const createServiceClient = () => {
	const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
	const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY

	if (!supabaseUrl || !supabaseSecretKey) {
		throw new Error("Missing Supabase environment variables")
	}

	return createClient(supabaseUrl, supabaseSecretKey, {
		auth: { persistSession: false },
	})
}
