"use client"

import { ErrorView } from "@/components/ui/ErrorView/ErrorView"

export default function ErrorBoundary({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	return <ErrorView error={error} reset={reset} />
}
