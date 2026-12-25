import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DemoSection from "@/components/DemoSection";
import InstallSection from "@/components/InstallSection";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-[#f2f2f0]">
      <Navbar />
      <main id="main">
        <HeroSection />
        <DemoSection />
        <InstallSection />
        <section className="border-b border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-16 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-medium tracking-tight">
                Notes on the pipeline
              </h2>
              <p className="mt-3 leading-relaxed text-[#c8c8c2]">
                The docs cover the CLI commands, the 3×3 grid, zone timeouts,
                and the errors you are likely to hit on a first run.
              </p>
            </div>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium"
            >
              Open documentation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
