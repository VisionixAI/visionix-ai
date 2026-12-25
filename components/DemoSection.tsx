const steps = [
  {
    title: "Read the frame",
    body: "The CLI takes a video path, opens it with OpenCV, and walks the frames.",
  },
  {
    title: "Find a person",
    body: "MediaPipe returns pose landmarks. Those points are enough to tell which cells of the grid are in use.",
  },
  {
    title: "Hold the zone",
    body: "A zone stays on while landmarks keep landing in it. After a short timeout with no sighting, it flips off.",
  },
];

export default function DemoSection() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-medium tracking-tight text-[#f2f2f0]">
            How a zone is marked
          </h2>
          <p className="mt-3 text-[#c8c8c2] leading-relaxed">
            The grid is a map of the frame, not a floor plan from extra
            sensors. If someone is visible in a cell, that cell is occupied.
            Nearby cells stay empty until landmarks move into them.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-xl border border-white/10 bg-[#141414] p-5"
            >
              <p className="font-mono text-xs text-[#a3a39e]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-medium text-[#f2f2f0]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#c8c8c2]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
