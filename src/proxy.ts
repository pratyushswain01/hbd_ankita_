import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, gateMode, isAllowed } from "@/lib/auth";

// Server-side gate: pages, photos and music are never sent without a valid cookie.
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/login" || pathname === "/api/login") return NextResponse.next();
  if (await isAllowed(req.cookies.get(COOKIE)?.value)) return NextResponse.next();
  if (gateMode() === "password" && pathname === "/") return NextResponse.redirect(new URL("/login", req.url));
  if (pathname === "/") return NextResponse.rewrite(new URL("/login", req.url));
  return new NextResponse("Private", { status: 401 });
}

export const config = { matcher: ["/((?!_next/static|favicon.ico|icon.svg).*)"] };
