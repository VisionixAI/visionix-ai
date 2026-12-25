import Link from "next/link";
import GridDemo from "@/components/GridDemo";

export default function HeroSection() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:py-24">
        <div>
          <p className="mb-5 text-sm text-[#a3a39e]">College project, 2025</p>
          <h1 className="max-w-xl text-4xl font-medium tracking-tight text-[#f2f2f0] sm:text-5xl sm:leading-[1.1]">
            Zone occupancy from an existing camera
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#c8c8c2]">
            Visionix divides a camera frame into a grid and marks each cell
            occupied or empty from pose landmarks. The output is a per-zone
            on or off signal. This prototype stops there. It does not switch
            lights or fans.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-md bg-[#f2f2f0] px-4 py-2.5 text-sm font-medium text-[#0b0b0b]"
            >
              See the grid
            </a>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-[#f2f2f0]"
            >
              Read the notes
            </Link>
          </div>
        </div>
        <div
          id="demo"
          className="scroll-mt-24 rounded-xl border border-white/10 bg-[#141414] p-4 sm:p-5"
        >
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 className="text-sm font-medium text-[#f2f2f0]">3×3 zones</h2>
            <p className="text-xs text-[#a3a39e]">Sample occupancy</p>
          </div>
          <GridDemo />
        </div>
      </div>
    </section>
  );
}
