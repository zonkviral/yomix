"use client"

import { LogIn } from "lucide-react"
import { Modal } from "@/components/ui/Modal/Modal"

import { useModal } from "@/hooks/useModal"
import { AuthModal } from "./AuthModal"

export const Auth = () => {
	const { isOpen, close, open } = useModal()

	return (
		<div className="ml-auto flex items-center gap-3 rounded-sm hover:bg-neutral-800/50">
			<button type="button" className="p-2" onClick={open}>
				<LogIn />
			</button>
			<Modal isOpen={isOpen} onClose={close} className="mx-auto text-amber-50">
				<AuthModal />
			</Modal>
		</div>
	)
}
