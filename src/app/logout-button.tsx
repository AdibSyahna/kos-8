"use client";

import { Button } from "@/components/ui/button"
import { useActionState } from "react";
import { logout } from "@/actions/auth.action";

export function LogoutButton() {
    const [/* state */, logoutAction, pending] = useActionState(logout, undefined);

    return (
        <form action={logoutAction}>
            <Button variant="outline" type="submit" disabled={pending}>
                {pending ? "Logging out..." : "Logout"}
            </Button>
        </form>
    )
}