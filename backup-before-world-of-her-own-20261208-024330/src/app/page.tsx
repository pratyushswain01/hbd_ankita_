import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Experience from "@/components/Experience";
import { content } from "@/data/birthday-content";
import { COOKIE, isAllowed } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const allowed = await isAllowed((await cookies()).get(COOKIE)?.value);
  return allowed
    ? { title: `${content.name} — A Little World of Magic`, description: content.greeting.subtitle }
    : {};
}

export default async function Page() {
  if (!(await isAllowed((await cookies()).get(COOKIE)?.value))) redirect("/login");
  return <Experience content={content} />;
}
