import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  const user = await getAuthenticatedUser(request);

  if (pathname === "/admin") {
    if (user) {
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }

    return NextResponse.next();
  }

  if (pathname.startsWith("/api/admin")) {
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    const requestHeaders = new Headers(request.headers);

    requestHeaders.set("x-user-id", user.userId);
    requestHeaders.set("x-user-role", user.role);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  // ==========================================
  // ADMIN PAGES
  // ==========================================

  if (!user) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};
