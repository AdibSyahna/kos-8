"use server";

import { cookies } from "next/headers";
import authService, { AuthResponse } from "@/services/auth.service";
import { redirect } from "next/navigation";
import jwtService from "@/services/jwt.service";

export async function login(prevState: unknown, formData: FormData) {
    const user = formData.get("user") as string;
    const password = formData.get("password") as string;

    // Validate input
    if (!user || !password) {
        return {
            error: "User and password are required",
        };
    }

    try {
        const Response: AuthResponse = await authService.login({ user, password });
        const cookieStore = await cookies();
        cookieStore.set("session", Response.token, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: Response.expiresInSeconds
        });
    } catch (err) {
        if (err instanceof Error) return { error: err.message };
        else return { error: err || "Unknown error." };
    }
    redirect("/");
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("session");
    redirect("/login");
}

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("session")?.value;
    return token ? jwtService.verifyToken(token) : null;  // async store
}