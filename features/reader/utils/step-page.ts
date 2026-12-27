export const stepPage = (index: number, delta: number, totalPages: number) => {
	const last = totalPages - 1
	if (delta > 0 && index >= last) return { index, edge: "end" as const }
	if (delta < 0 && index <= 0) return { index, edge: "start" as const }
	return { index: Math.max(0, Math.min(index + delta, last)), edge: null }
}
