import "server-only"

import { cookies } from "next/headers"

export const getSystemLang = async (): Promise<"en" | "ru"> => {
    const value = (await cookies()).get("system_lang")?.value
    return value && /^[a-z]{2,3}$/.test(value) ? (value as "en" | "ru") : "en"
}
