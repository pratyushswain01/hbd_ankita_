import Link from "next/link";

export default function NotFound() {
  return (
    <main className="night grid min-h-svh place-items-center p-6 text-center">
      <div>
        <h1 className="serif text-4xl">This path leads into the mist</h1>
        <Link href="/" className="btn-magic mt-8 inline-block">Back to the garden</Link>
      </div>
    </main>
  );
}
