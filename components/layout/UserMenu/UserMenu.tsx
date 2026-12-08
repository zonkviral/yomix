import type { Profile } from "@/lib/supabase/type"
import { NotificationMenu } from "./NotificationMenu"
import { UserDropdownMenu } from "./UserDropdownMenu"

interface UserMenuProps {
	profile: Profile
}

export const UserMenu = ({ profile }: UserMenuProps) => {
	return (
		<div className="ml-auto flex gap-3 select-none">
			<NotificationMenu />
			<UserDropdownMenu profile={profile} />
		</div>
	)
}
