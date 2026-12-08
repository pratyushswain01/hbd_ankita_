import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, MAX_AGE, createToken, passwordMatches } from "@/lib/auth";

const go = (path: string) => new NextResponse(null, { status: 303, headers: { Location: path } });

export async function POST(req: NextRequest) {
  const form = await req.formData();
  if (!(await passwordMatches(String(form.get("password") ?? "")))) {
    await new Promise((r) => setTimeout(r, 1200)); // slows down guessing
    return go("/login?error=1");
  }
  const res = go("/");
  res.cookies.set(COOKIE, await createToken(), {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: MAX_AGE,
    secure: req.nextUrl.protocol === "https:" || req.headers.get("x-forwarded-proto") === "https",
  });
  return res;
}
