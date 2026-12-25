import { PRODUCT_REPO } from "@/lib/site";

const commands = `git clone https://github.com/VisionixAI/visionix.git
cd visionix/cli
npm install
node bin/visionix.js analyze ./room.mp4`;

export default function InstallSection() {
  return (
    <section id="install" className="scroll-mt-24 border-b border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-[#f2f2f0]">
            Run the CLI
          </h2>
          <p className="mt-3 leading-relaxed text-[#c8c8c2]">
            The command-line tool is not published to npm. Clone the product
            repository, install the CLI package, then point it at a video file.
            Python 3 and pip are required for analysis. Setup notes live in the
            CLI README.
          </p>
          <p className="mt-4 text-sm text-[#a3a39e]">
            Needs Node.js 18 or newer, plus Python 3.7 or newer.
          </p>
          <a
            href={`${PRODUCT_REPO}/blob/main/cli/README.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex text-sm text-[#f2f2f0] underline decoration-white/25 underline-offset-4"
          >
            CLI README
          </a>
        </div>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111]">
          <div className="border-b border-white/10 px-4 py-2.5 text-xs text-[#a3a39e]">
            Terminal
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-sm leading-7 text-[#e6e6e1]">
            <code>{commands}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
