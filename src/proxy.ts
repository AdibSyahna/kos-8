import { NextRequest, NextResponse } from "next/server";
import jwtService from '@/services/jwt.service';

export function proxy(request: NextRequest) {
    const token = request.cookies.get("session")?.value;
    const session = token ? jwtService.verifyToken(token) : null;

    // every path is sensitive
    // except for /login
    if (!session && request.nextUrl.pathname !== "/login") {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    if (session && request.nextUrl.pathname === "/login") {
        return NextResponse.redirect(new URL("/", request.url));
    }
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.\\w+$).*)",
    ],
};