import { AnimatedBorder } from "@/components/ui/AnimatedBorder/AnimatedBorder"

interface AuthSubmitButtonProps {
	isSubmitting: boolean
	label: string
	loadingLabel: string
}

export const AuthSubmitButton = ({ isSubmitting, label, loadingLabel }: AuthSubmitButtonProps) => (
	<AnimatedBorder isAnimating={isSubmitting} className="w-full overflow-hidden rounded-xl p-0.5">
		<button
			type="submit"
			disabled={isSubmitting}
			className={`relative z-10 flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
				isSubmitting
					? "bg-rose-950 text-rose-200"
					: "bg-rose-700 text-white hover:bg-rose-800"
			}`}
		>
			{isSubmitting ? loadingLabel : label}
		</button>
	</AnimatedBorder>
)
