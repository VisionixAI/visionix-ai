"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center bg-[#0b0b0b] px-4 text-[#f2f2f0]">
      <div className="mx-auto max-w-lg">
        <p className="text-sm text-[#a3a39e]">Something went wrong</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight">
          The page could not be shown
        </h1>
        <p className="mt-3 leading-relaxed text-[#c8c8c2]">
          A rendering error stopped this view. Try again, or return to the
          landing page.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-md bg-[#f2f2f0] px-4 py-2.5 text-sm font-medium text-[#0b0b0b]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium"
          >
            Back to Visionix
          </Link>
        </div>
      </div>
    </div>
  );
}
