import { NextResponse } from "next/server";

export function middleware(request) {

    // MOCK AUTH COOKIE
    const role = request.cookies.get("user_role")?.value || "member";

    // MOCK TENANT
    const tenantId =
        role === "admin"
            ? "team-alpha"
            : "team-beta";

    // PROTECT ADMIN ROUTE
    if (
        request.nextUrl.pathname.startsWith("/admin") &&
        role !== "admin"
    ) {
        return NextResponse.redirect(
            new URL("/403", request.url)
        );
    }

    // CLONE HEADERS
    const requestHeaders = new Headers(request.headers);

    // INJECT MULTI-TENANT HEADER
    requestHeaders.set("x-tenant-id", tenantId);

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: [
        "/admin/:path*",
        "/dashboard/:path*",
    ],
};