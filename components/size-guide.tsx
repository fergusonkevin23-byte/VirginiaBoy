"use client";

import { useId, useRef } from "react";

const tops = [
  ["XS", "34", "32"],
  ["S", "36", "34"],
  ["M", "39", "36"],
  ["L", "42", "38"],
  ["XL", "45", "40"],
];

const bottoms = [
  ["30", "30", "38"],
  ["32", "32", "40"],
  ["34", "34", "42"],
  ["36", "36", "44"],
];

export function SizeGuide() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        className="product-kicker underline"
        onClick={() => dialogRef.current?.showModal()}
      >
        Size guide
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="max-h-[90vh] w-[min(100%,40rem)] overflow-auto border border-border bg-background p-0 text-foreground backdrop:bg-foreground/40"
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-2xl">
              Size guide
            </h2>
            <button
              type="button"
              className="inline-flex h-11 items-center px-3 text-sm underline"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </div>
          <p className="mt-3 border border-border bg-surface px-3 py-2 text-sm text-muted">
            <strong className="font-medium text-foreground">Placeholder. </strong>
            These measurements are filler and must be replaced before any piece
            is sold. Do not use them to choose a size.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[20rem] text-left text-sm">
              <caption className="mb-2 text-left font-medium">
                Tops, sample inches
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-2 pr-4 font-medium">Size</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Chest</th>
                  <th scope="col" className="py-2 font-medium">Sleeve</th>
                </tr>
              </thead>
              <tbody>
                {tops.map((row) => (
                  <tr key={row[0]} className="border-b border-border">
                    <th scope="row" className="py-2 pr-4 font-medium">{row[0]}</th>
                    <td className="py-2 pr-4">{row[1]}</td>
                    <td className="py-2">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[20rem] text-left text-sm">
              <caption className="mb-2 text-left font-medium">
                Bottoms, sample inches
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="py-2 pr-4 font-medium">Waist</th>
                  <th scope="col" className="py-2 pr-4 font-medium">Waist measure</th>
                  <th scope="col" className="py-2 font-medium">Hip</th>
                </tr>
              </thead>
              <tbody>
                {bottoms.map((row) => (
                  <tr key={row[0]} className="border-b border-border">
                    <th scope="row" className="py-2 pr-4 font-medium">{row[0]}</th>
                    <td className="py-2 pr-4">{row[1]}</td>
                    <td className="py-2">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </>
  );
}
