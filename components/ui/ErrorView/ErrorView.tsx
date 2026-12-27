"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect } from "react"

export interface ErrorActionLink {
	href: string
	label: string
}

export interface ErrorViewProps {
	title?: string
	eyebrow?: string
	message: string
	digest?: string
	onRetry?: () => void
	retryLabel?: string
	secondaryAction?: ErrorActionLink
	variant?: "full" | "compact"
	error?: Error & { digest?: string }
}

export const ErrorView = ({
	title = "Error",
	eyebrow = "Something went wrong",
	message,
	digest,
	onRetry,
	retryLabel = "Try again",
	secondaryAction,
	variant = "full",
	error,
}: ErrorViewProps) => {
	useEffect(() => {
		if (error) {
			console.error(error)
		}
	}, [error])

	const resolvedDigest = digest ?? error?.digest
	const isFull = variant === "full"

	return (
		<div
			role="alert"
			className={
				isFull
					? "relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#111319] px-6 text-white"
					: "flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center text-white"
			}
		>
			{isFull && (
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
					<div className="h-125 w-125 rounded-full bg-rose-900/20 blur-[120px]" />
				</div>
			)}

			{isFull && (
				<div className="relative z-10 mb-8 h-64 w-64 drop-shadow-[0_0_40px_rgba(136,19,55,0.6)]">
					<Image src="/error.png" alt="" fill className="object-contain" />
				</div>
			)}

			<div className="relative z-10 flex flex-col items-center gap-3 text-center">
				{isFull && eyebrow && (
					<span className="text-sm font-semibold tracking-[0.3em] text-rose-500 uppercase">
						{eyebrow}
					</span>
				)}

				{isFull ? (
					<h1 className="text-5xl font-black tracking-tight text-white">
						{title}
						<span className="text-rose-500">.</span>
					</h1>
				) : null}

				<p
					className={
						isFull
							? "mt-2 max-w-sm text-sm leading-relaxed text-gray-400"
							: "max-w-sm text-gray-300"
					}
				>
					{message}
				</p>

				{(onRetry || secondaryAction) && (
					<div className={isFull ? "mt-6 flex gap-3" : "flex gap-3"}>
						{onRetry && (
							<button
								type="button"
								onClick={onRetry}
								className={
									isFull
										? "rounded bg-rose-800 px-6 py-2 text-sm font-semibold shadow-md shadow-rose-900/50 transition hover:bg-rose-700 hover:shadow-lg hover:shadow-rose-900/70"
										: "rounded bg-rose-900 px-3 py-1.5 text-sm text-gray-100 transition hover:bg-rose-800"
								}
							>
								{retryLabel}
							</button>
						)}

						{secondaryAction && (
							<Link
								href={secondaryAction.href}
								className={
									isFull
										? "rounded bg-gray-700 px-6 py-2 text-sm font-semibold shadow-md shadow-gray-900/50 transition hover:bg-gray-600 hover:shadow-lg"
										: "rounded px-3 py-1.5 text-sm text-gray-300 transition hover:bg-white/5"
								}
							>
								{secondaryAction.label}
							</Link>
						)}
					</div>
				)}

				{resolvedDigest && (
					<p className="mt-4 text-xs text-gray-600">Error ID: {resolvedDigest}</p>
				)}
			</div>
		</div>
	)
}
