"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { lifecycle } from "@/components/home/lifecycle";

export const heroStages = lifecycle;

/**
 * Per-stage beats: 0 typing the prompt, 1 thinking, 2 answer shown, 3 action done.
 * Each value is how long that beat holds before moving on.
 */
const stepDurations = [900, 700, 1100, 2000];

type HeroStageContextValue = {
  stage: number;
  step: number;
  animated: boolean;
  setPaused: (paused: boolean) => void;
  goTo: (index: number) => void;
};

const HeroStageContext = createContext<HeroStageContextValue | null>(null);

export function useHeroStage() {
  return useContext(HeroStageContext);
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Animate only on the client, and only when the visitor allows motion. */
function useAnimated() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => !window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}

export function HeroStageProvider({ children }: { children: ReactNode }) {
  const animated = useAnimated();
  // Start on a finished first exchange so the card is never empty on load.
  const [stage, setStage] = useState(0);
  const [step, setStep] = useState(3);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!animated || paused) return;

    const id = window.setTimeout(() => {
      if (step < stepDurations.length - 1) {
        setStep(step + 1);
      } else {
        setStage((stage + 1) % heroStages.length);
        setStep(0);
      }
    }, stepDurations[step]);

    return () => window.clearTimeout(id);
  }, [animated, paused, stage, step]);

  // Jumping to a stage shows its full exchange; the cycle resumes from there.
  const goTo = useCallback((index: number) => {
    setStage(index);
    setStep(3);
  }, []);

  const value = useMemo(
    () => ({ stage, step: animated ? step : 3, animated, setPaused, goTo }),
    [stage, step, animated, goTo],
  );

  return (
    <HeroStageContext.Provider value={value}>
      {children}
    </HeroStageContext.Provider>
  );
}

/** Headline word that follows the Copilot's current stage. Decorative: the h1 carries a static sentence. */
export function HeroStageWord() {
  const stage = useHeroStage()?.stage ?? 0;
  const previous = (stage - 1 + heroStages.length) % heroStages.length;

  return (
    <span className="rotator" aria-hidden="true">
      {heroStages.map((item, i) => (
        <span
          className={`rotator__word${i === stage ? " is-active" : ""}${i === previous ? " is-leaving" : ""}`}
          key={item.word}
        >
          {item.word}
        </span>
      ))}
    </span>
  );
}
