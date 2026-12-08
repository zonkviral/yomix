interface HoverZoneProps {
	children: React.ReactNode
	onShow: () => void
	onHide: () => void
	className?: string
}

export const HoverTrigger = ({ children, onShow, onHide, className }: HoverZoneProps) => {
	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: This element is an intentional hover detection zone, not an interactive control.
		<div className={className} onMouseEnter={onShow} onMouseLeave={onHide}>
			{children}
		</div>
	)
}
