"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { site } from "@/lib/site";

type Phase = "loading" | "exiting" | "done";

const CLIMB_MS = 1400;
const PAGE_WAIT_MS = 4000;
const FONT_WAIT_MS = 2500;
const FINISH_MS = 400;
const EXIT_MS = 900;
const WAITING_COUNT = 86;
const BRICK_ROWS = Array.from({ length: 12 }, (_, row) => row);
const BRICKS_PER_ROW = Array.from({ length: 8 }, (_, column) => column);

function easeOut(progress: number) {
  return 1 - Math.pow(1 - Math.min(progress, 1), 3);
}

export function PageLoader({ label = "Preparing your workspace" }: { label?: string }) {
  const [phase, setPhase] = useState<Phase>("loading");
  const countRef = useRef<HTMLSpanElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const started = performance.now();
    let finishStarted: number | undefined;
    let fontsReady = false;
    let frame: number;
    let exitTimer: number | undefined;

    void document.fonts.ready.then(() => {
      fontsReady = true;
    });

    function update(now: number) {
      const elapsed = now - started;
      const pageReady = document.readyState === "complete" || elapsed >= PAGE_WAIT_MS;
      const canFinish = elapsed >= CLIMB_MS && pageReady && (fontsReady || elapsed >= FONT_WAIT_MS);

      if (canFinish) finishStarted ??= now;

      const finishElapsed = finishStarted === undefined ? 0 : now - finishStarted;
      const value =
        WAITING_COUNT * easeOut(elapsed / CLIMB_MS) +
        (100 - WAITING_COUNT) * easeOut(finishElapsed / FINISH_MS);

      wallRef.current?.style.setProperty("--wall-progress", String(value));

      if (countRef.current) {
        // Keep 100 for the final frame rather than rounding up to it early.
        const count = finishElapsed >= FINISH_MS ? 100 : Math.min(99, Math.round(value));
        countRef.current.textContent = String(count).padStart(2, "0");
      }

      if (finishElapsed >= FINISH_MS) {
        setPhase("exiting");
        exitTimer = window.setTimeout(() => setPhase("done"), EXIT_MS);
        return;
      }

      frame = window.requestAnimationFrame(update);
    }

    frame = window.requestAnimationFrame(update);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <>
      <div
        className="page-loader"
        data-phase={phase}
        role="status"
        aria-label={`Loading ${site.name}`}
        aria-hidden={phase === "exiting"}
      >
        <div ref={wallRef} className="page-loader__wall" aria-hidden="true">
          {BRICK_ROWS.map((row) => (
            <div key={row} className="page-loader__brick-row">
              {BRICKS_PER_ROW.map((column) => (
                <span
                  key={column}
                  className="page-loader__brick"
                  style={{
                    "--brick-start": (BRICK_ROWS.length - 1 - row) * 7 + column * 2,
                  } as CSSProperties}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="page-loader__content">
          <Image
            src="/roofx-logo.png"
            alt=""
            width={240}
            height={51}
            preload
            className="h-10 w-auto sm:h-12"
          />
          <p className="page-loader__status">
            {label}{" "}
            <span ref={countRef} className="page-loader__count" aria-hidden="true">
              00
            </span>
          </p>
        </div>
      </div>
      <noscript>
        <style>{".page-loader{display:none!important}"}</style>
      </noscript>
    </>
  );
}
