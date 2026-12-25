"use client";

import { useEffect, useId, useState } from "react";
import mermaid from "mermaid";

let mermaidReady = false;

function ensureMermaid() {
  if (mermaidReady) return;
  mermaid.initialize({
    startOnLoad: false,
    theme: "dark",
    securityLevel: "strict",
    themeVariables: {
      background: "#111111",
      primaryColor: "#2a2a2a",
      primaryTextColor: "#f2f2f0",
      lineColor: "#c8c8c2",
      secondaryColor: "#1a1a1a",
      tertiaryColor: "#141414",
    },
  });
  mermaidReady = true;
}

export default function Mermaid({ chart }: { chart: string }) {
  const reactId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const source = chart.trim();

    if (!source) {
      setError("This diagram is empty.");
      setSvg("");
      return;
    }

    ensureMermaid();
    mermaid
      .render(`visionix-diagram-${reactId}`, source)
      .then(({ svg: rendered }) => {
        if (!cancelled) {
          setSvg(rendered);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSvg("");
          setError("The diagram could not be drawn. The source is shown below.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (error) {
    return (
      <div className="my-6 rounded-lg border border-white/10 bg-[#141414] p-4">
        <p className="text-sm text-[#d8d4c8]">{error}</p>
        <pre className="mt-3 overflow-x-auto font-mono text-xs text-[#a3a39e]">
          {chart}
        </pre>
      </div>
    );
  }

  if (!svg) {
    return (
      <div
        className="my-6 rounded-lg border border-white/10 bg-[#141414] p-6 text-sm text-[#a3a39e]"
        aria-live="polite"
      >
        Drawing diagram…
      </div>
    );
  }

  return (
    <>
      <figure className="my-6 rounded-lg border border-white/10 bg-[#141414] p-4">
        <div
          className="overflow-x-auto [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <figcaption className="mt-3 flex justify-end">
          <button
            type="button"
            className="text-sm text-[#a3a39e] underline decoration-white/20 underline-offset-4 hover:text-[#f2f2f0]"
            onClick={() => setOpen(true)}
          >
            Expand diagram
          </button>
        </figcaption>
      </figure>

      {open ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded diagram"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-xl border border-white/10 bg-[#111] p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                className="text-sm text-[#f2f2f0]"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
            <div
              className="[&_svg]:h-auto [&_svg]:w-full"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
