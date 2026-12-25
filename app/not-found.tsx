import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0b] text-[#f2f2f0]">
      <Navbar />
      <main id="main" className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 sm:px-6">
        <p className="text-sm text-[#a3a39e]">404</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight">
          This page is not on the site
        </h1>
        <p className="mt-3 max-w-lg leading-relaxed text-[#c8c8c2]">
          The address may be mistyped, or the page may have moved. The landing
          page and the docs are still available.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-[#f2f2f0] px-4 py-2.5 text-sm font-medium text-[#0b0b0b]"
          >
            Back to Visionix
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium"
          >
            Open docs
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
