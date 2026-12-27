"use client"

import { ErrorView } from "@/components/ui/ErrorView/ErrorView"

export default function ErrorBoundary({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	return (
		<ErrorView
			variant="full"
			error={error}
			message={error.message || "An unexpected error occurred. Please try again."}
			onRetry={reset}
			secondaryAction={{ href: "/", label: "Go home" }}
		/>
	)
}
