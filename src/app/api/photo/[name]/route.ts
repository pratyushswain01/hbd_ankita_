import { readFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { COOKIE, isAllowed } from "@/lib/auth";

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".svg": "image/svg+xml",
};

export async function GET(req: NextRequest, ctx: { params: Promise<{ name: string }> }) {
  if (!(await isAllowed(req.cookies.get(COOKIE)?.value))) return new Response("Private", { status: 401 });
  const name = path.basename((await ctx.params).name);
  const type = TYPES[path.extname(name).toLowerCase()];
  if (!type) return new Response("Not found", { status: 404 });
  try {
    const file = await readFile(path.join(process.cwd(), "private", "photos", name));
    return new Response(new Uint8Array(file), {
      headers: { "Content-Type": type, "Cache-Control": "private, max-age=3600", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
