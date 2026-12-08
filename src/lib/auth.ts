export const COOKIE = "magic_pass";
export const MAX_AGE = 60 * 60 * 24 * 30;

const enc = new TextEncoder();

async function hmac(key: string, message: string) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(message));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** "open" = no gate, "locked" = production without a password (fail closed). */
export function gateMode(): "password" | "open" | "locked" {
  if (process.env.SITE_PASSWORD) return "password";
  if (process.env.NODE_ENV !== "production" || process.env.ALLOW_PUBLIC === "true") return "open";
  return "locked";
}

export async function createToken() {
  const expires = Date.now() + MAX_AGE * 1000;
  return `${expires}.${await hmac(process.env.SITE_PASSWORD!, `v1:${expires}`)}`;
}

export async function isAllowed(token: string | undefined) {
  const mode = gateMode();
  if (mode !== "password") return mode === "open";
  const [expires, sig] = (token ?? "").split(".");
  if (!sig || !(Number(expires) > Date.now())) return false;
  return safeEqual(sig, await hmac(process.env.SITE_PASSWORD!, `v1:${expires}`));
}

export async function passwordMatches(input: string) {
  const secret = process.env.SITE_PASSWORD;
  if (!secret) return false;
  return safeEqual(await hmac(secret, input), await hmac(secret, secret));
}
