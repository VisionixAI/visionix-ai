"use client";

import { useEffect, useMemo, useState } from "react";

const SIZE = 3;

const PATTERNS: number[][] = [
  [0],
  [0, 1],
  [1, 4],
  [4, 5],
  [5, 8],
  [8],
  [],
];

function zoneLabel(index: number) {
  const row = Math.floor(index / SIZE) + 1;
  const col = (index % SIZE) + 1;
  return `${row}-${col}`;
}

export default function GridDemo() {
  const [step, setStep] = useState(0);
  const occupied = useMemo(() => new Set(PATTERNS[step]), [step]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setStep((current) => (current + 1) % PATTERNS.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div>
      <div
        className="grid grid-cols-3 gap-2"
        role="img"
        aria-label="Three by three occupancy grid. Highlighted cells are occupied."
      >
        {Array.from({ length: SIZE * SIZE }).map((_, index) => {
          const on = occupied.has(index);
          return (
            <div
              key={index}
              className={`flex aspect-square flex-col justify-between rounded-md border p-2 text-xs transition-colors duration-300 ${
                on
                  ? "border-[#d8d4c8]/50 bg-[#d8d4c8]/15 text-[#f2f2f0]"
                  : "border-white/10 bg-white/[0.03] text-[#8a8a84]"
              }`}
            >
              <span className="font-mono">{zoneLabel(index)}</span>
              <span>{on ? "Occupied" : "Empty"}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-[#a3a39e]">
        {occupied.size === 0
          ? "No landmarks in frame. Every zone is empty."
          : `Occupied zones: ${[...occupied].map(zoneLabel).join(", ")}.`}
      </p>
    </div>
  );
}
