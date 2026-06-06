"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { VillaRevealOverlay } from "./VillaRevealOverlay";
import { ZoomTextOverlay } from "./ZoomTextOverlay";

const ZOOM_STEPS = 520; // slower progression so phases are clearly separated
const LERP_FACTOR = 0.1; // faster convergence so zoom does not feel stuck
const PHASE_LOCK_POINT = 0.84; // phase 1 ends here: villa + heading content is fully visible
const GESTURE_GAP_MS = 220; // require a small pause to treat as a new gesture

export const OurInterior = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const targetRef = useRef(0);   // where we want to be
  const currentRef = useRef(0);  // smoothed current value
  const rafRef = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const phaseLockRef = useRef<"none" | "down" | "up">("none");
  const lastInputTsRef = useRef(0);

  const clamp = useCallback((v: number) => Math.min(1, Math.max(0, v)), []);
  const mapRange = useCallback(
    (value: number, start: number, end: number) => {
      if (end <= start) return 0;
      return clamp((value - start) / (end - start));
    },
    [clamp],
  );

  // Smoothing loop — runs every frame until target and current converge
  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    const loop = () => {
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) < 0.0005) {
        currentRef.current = targetRef.current;
        setProgress(currentRef.current);
        rafRef.current = null;
        return;
      }
      currentRef.current += diff * LERP_FACTOR;
      setProgress(currentRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
  }, []);

  const advance = useCallback((delta: number) => {
    targetRef.current = clamp(targetRef.current + delta);
    startLoop();
  }, [clamp, startLoop]);

  const wheelStep = useCallback((deltaY: number) => {
    const signedStep = Math.sign(deltaY) * (Math.min(Math.abs(deltaY), 42) / ZOOM_STEPS);
    return signedStep;
  }, []);

  const isNewGesture = useCallback(() => {
    const now = performance.now();
    const gap = now - lastInputTsRef.current;
    lastInputTsRef.current = now;

    return gap >= GESTURE_GAP_MS;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();

      // Pin while zooming forward (scroll down, zoom not done yet)
      if (rect.top > -12 && rect.top <= 12 && targetRef.current < 1) {
        window.scrollTo({ top: window.scrollY + rect.top });
      }
      // Pin while zooming backward (scroll up, zoom not fully reversed yet)
      // Keep section pinned near top until text is fully back to normal.
      if (
        rect.top > -20 &&
        rect.top < 32 &&
        (targetRef.current > 0 || currentRef.current > 0.01)
      ) {
        window.scrollTo({ top: window.scrollY + rect.top });
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();

      const atTopDown = rect.top >= -8 && rect.top <= 12;
      const atTopUp = rect.top >= -20 && rect.top <= 32;

      if (e.deltaY > 0 && atTopDown && targetRef.current < 1) {
        // Scrolling down, zoom not complete → intercept and zoom in
        e.preventDefault();

        // Momentum guard: lock at midpoint, release on next gesture
        if (phaseLockRef.current === "down") {
          if (!isNewGesture()) return;
          phaseLockRef.current = "none";
        }

        const step = wheelStep(e.deltaY);
        const nextTarget = clamp(targetRef.current + step);
        if (targetRef.current < PHASE_LOCK_POINT && nextTarget >= PHASE_LOCK_POINT) {
          phaseLockRef.current = "down";
          targetRef.current = PHASE_LOCK_POINT;
          startLoop();
          return;
        }

        advance(step);
      } else if (e.deltaY < 0 && atTopUp && (targetRef.current > 0 || currentRef.current > 0.01)) {
        // Scrolling up, zoom not fully reversed → intercept and zoom out
        e.preventDefault();
        if (Math.abs(rect.top) > 0.5) {
          window.scrollTo({ top: window.scrollY + rect.top });
        }

        if (phaseLockRef.current === "up") {
          if (!isNewGesture()) return;
          phaseLockRef.current = "none";
        }

        const step = wheelStep(e.deltaY);
        const nextTarget = clamp(targetRef.current + step);
        if (targetRef.current > PHASE_LOCK_POINT && nextTarget <= PHASE_LOCK_POINT) {
          phaseLockRef.current = "up";
          targetRef.current = PHASE_LOCK_POINT;
          startLoop();
          return;
        }

        advance(step);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!sectionRef.current || touchStartY.current === null) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const atTopDown = rect.top >= -8 && rect.top <= 12;
      const atTopUp = rect.top >= -20 && rect.top <= 32;

      const dy = touchStartY.current - e.touches[0].clientY;
      touchStartY.current = e.touches[0].clientY;

      if (dy > 0 && atTopDown && targetRef.current < 1) {
        e.preventDefault();

        if (phaseLockRef.current === "down") {
          if (!isNewGesture()) return;
          phaseLockRef.current = "none";
        }

        const step = wheelStep(dy);
        const nextTarget = clamp(targetRef.current + step);
        if (targetRef.current < PHASE_LOCK_POINT && nextTarget >= PHASE_LOCK_POINT) {
          phaseLockRef.current = "down";
          targetRef.current = PHASE_LOCK_POINT;
          startLoop();
          return;
        }

        advance(step);
      } else if (dy < 0 && atTopUp && (targetRef.current > 0 || currentRef.current > 0.01)) {
        e.preventDefault();
        if (Math.abs(rect.top) > 0.5) {
          window.scrollTo({ top: window.scrollY + rect.top });
        }

        if (phaseLockRef.current === "up") {
          if (!isNewGesture()) return;
          phaseLockRef.current = "none";
        }

        const step = wheelStep(dy);
        const nextTarget = clamp(targetRef.current + step);
        if (targetRef.current > PHASE_LOCK_POINT && nextTarget <= PHASE_LOCK_POINT) {
          phaseLockRef.current = "up";
          targetRef.current = PHASE_LOCK_POINT;
          startLoop();
          return;
        }

        advance(step);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [advance, clamp, isNewGesture, startLoop, wheelStep]);

  const scale = 1 + Math.min(progress, 0.72) * 2.2;
  const villaRevealProgress = mapRange(progress, 0.58, 0.74);
  const headingRevealProgress = mapRange(progress, 0.6, 0.8);
  const cardsRevealProgress = mapRange(progress, 0.9, 1);
  const villaVisible = headingRevealProgress > 0;

  return (
    // A fixed-height anchor so the sticky container has somewhere to pin.
    // Users don't scroll this height — wheel/touch events are intercepted.
    <section ref={sectionRef} className="relative h-screen w-full bg-black" suppressHydrationWarning>
      <div className="relative h-screen w-full overflow-hidden" suppressHydrationWarning>
        {/* Background: original interior image, fades out as zoom nears end */}
        <Image
          src="/images/home/ourinteriorbg.jpg"
          alt="Interior background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          style={{ opacity: 1 - villaRevealProgress, transition: "opacity 0.45s ease" }}
        />

        {/* Villa image: fades in only after zoom completes */}
        <Image
          src="/images/home/villa.jpg"
          alt="Villa"
          fill
          sizes="100vw"
          className="object-cover object-center"
          style={{
            opacity: villaRevealProgress,
            filter: `blur(${cardsRevealProgress * 8}px)`,
            transition: "opacity 0.45s ease, filter 0.45s ease",
          }}
        />

        <VillaRevealOverlay
          visible={villaVisible}
          progress={progress}
          headingRevealProgress={headingRevealProgress}
          cardsRevealProgress={cardsRevealProgress}
        />
        <ZoomTextOverlay progress={progress} scale={scale} />
      </div>
      
    </section>
  );
};
