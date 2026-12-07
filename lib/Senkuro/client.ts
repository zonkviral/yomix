const API = process.env.SENKURO_URL
const HEADERS = { "content-type": "application/json", accept: "application/json" }

export const senkuroRequest = async <T>(
    operationName: string,
    query: string,
    variables: Record<string, unknown>,
): Promise<T> => {
    const res = await fetch(`${API}`, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify({ operationName, query, variables }),
    })
    if (!res.ok) throw new Error(`Senkuro ${res.status}`)
    const json = await res.json()
    if (json.errors) throw new Error(`Senkuro ${operationName}: ${JSON.stringify(json.errors)}`)
    return json.data as T
}
