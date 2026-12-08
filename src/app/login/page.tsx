import { gateMode } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const locked = gateMode() === "locked";
  return (
    <main className="night grid min-h-svh place-items-center p-6">
      <div className="glass w-full max-w-sm rounded-3xl p-8 text-center">
        <div aria-hidden className="text-4xl">🌙</div>
        <h1 className="serif mt-3 text-3xl">A secret garden</h1>
        {locked ? (
          <p className="mt-4 text-sm text-lilac">
            This site is locked until it is set up. Add a <code>SITE_PASSWORD</code> environment variable and restart or redeploy.
          </p>
        ) : (
          <form action="/api/login" method="post" className="mt-6 space-y-4">
            <label htmlFor="password" className="block text-sm text-lilac">Whisper the magic word to come in</label>
            <input id="password" name="password" type="password" required autoComplete="current-password"
              className="w-full rounded-full border border-white/25 bg-white/10 px-5 py-3 text-center text-base outline-none focus:border-gold" />
            {error && <p role="alert" className="text-sm text-pink">That was not the magic word. Try again.</p>}
            <button className="btn-magic w-full">Open the gate</button>
          </form>
        )}
      </div>
    </main>
  );
}
