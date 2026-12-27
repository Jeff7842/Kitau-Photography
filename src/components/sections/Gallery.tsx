"use client";

import { useState } from "react";
import { buttonClass } from "@/components/ui/Button";

/** Photos that lock together like a brick wall, with a button for the rest. */
export function Gallery({
  photos,
  firstBatch,
}: {
  photos: { name: string; ratio: number; node: React.ReactNode }[];
  firstBatch: number;
}) {
  const [all, setAll] = useState(false);
  const shown = all ? photos : photos.slice(0, firstBatch);
  /** Rows to cover: photo height plus the gap, counted in rows of 0.5% of the width. */
  const rows = (ratio: number, column: number, gap: number) =>
    Math.round((column / ratio + gap) / 0.5);

  return (
    <>
      <div className="masonry">
        <ul>
          {shown.map(({ name, ratio, node }) => (
            <li
              key={name}
              style={
                {
                  "--rows-2": rows(ratio, 48.8, 2.3),
                  "--rows-4": rows(ratio, 24.1, 1.3),
                } as React.CSSProperties
              }
            >
              {node}
            </li>
          ))}
        </ul>
      </div>
      {!all && photos.length > firstBatch && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setAll(true)}
            className={buttonClass({ look: "outline" })}
          >
            Show more photos
          </button>
        </div>
      )}
    </>
  );
}
