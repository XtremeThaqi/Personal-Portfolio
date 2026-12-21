import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-black via-zinc-950 to-black px-5 text-center">
      <p className="text-lg font-semibold text-red-500">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-lg text-zinc-400">This page doesn&apos;t exist or has moved.</p>
      <Link
        href="/"
        className="mt-8 rounded-2xl bg-white px-10 py-4 font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
      >
        Back to home
      </Link>
    </main>
  );
}
