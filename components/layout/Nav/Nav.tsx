import { Bookmark, HomeIcon, Library } from "lucide-react"
import Link from "next/link"

const navItems = [
	{ title: "Главная", icon: HomeIcon, href: "/" },
	{ title: "Каталог", icon: Library, href: "/catalog" },
	{ title: "Закладки", icon: Bookmark, href: "/bookmarks" },
]

export const Nav = () => {
	const navRender = () =>
		navItems.map((item) => {
			const Icon = item.icon
			return (
				<li key={item.title}>
					<Link
						className="flex items-center gap-3 p-3 pl-5 text-lg hover:bg-secondary"
						href={item.href}
					>
						<Icon />
						<span>{item.title}</span>
					</Link>
				</li>
			)
		})
	return (
		<nav className="col-start-1 row-start-2 border-r border-primary bg-surface pt-7 select-none">
			<ul className="list-none items-center text-xl">{navRender()}</ul>
		</nav>
	)
}
