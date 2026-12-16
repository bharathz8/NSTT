import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C9A66B]">404</p>
      <h1 className="font-editorial mt-3 text-4xl font-semibold text-[#172B36]">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#52636D]">
        The page you are looking for may have moved or does not exist. Let us help you get back on
        your journey.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="rounded-md bg-[#082B3D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0D506E]"
        >
          Return Home
        </Link>
        <Link
          href="/get-quote"
          className="rounded-md bg-[#C9A66B] px-6 py-2.5 text-sm font-semibold text-[#082B3D] hover:bg-[#b8955a]"
        >
          Get a Quote
        </Link>
      </div>
    </div>
  );
}
