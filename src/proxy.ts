import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = ["/dashboard", "/courses", "/exercises", "/projects", "/quiz", "/roadmap", "/technologies", "/profile", "/settings", "/admin"];
const adminRoutes = ["/admin"];
const authRoutes = ["/login", "/register"];

const authProxy = auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;
  const isAdmin = req.auth?.user && (req.auth.user as { role?: string }).role === "ADMIN";

  // Redirect logged-in users away from auth pages
  if (authRoutes.some((r) => pathname.startsWith(r)) && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  // Protect admin routes
  if (adminRoutes.some((r) => pathname.startsWith(r)) && !isAdmin) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login", req.nextUrl));
    }
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  // Protect app routes
  if (protectedRoutes.some((r) => pathname.startsWith(r)) && !isLoggedIn) {
    const callbackUrl = encodeURIComponent(pathname);
    return NextResponse.redirect(new URL(`/login?callbackUrl=${callbackUrl}`, req.nextUrl));
  }

  return NextResponse.next();
});

export function proxy(request: NextRequest) {
  return authProxy(request, {} as any);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
