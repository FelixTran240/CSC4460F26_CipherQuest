"use client";

import { useCallback, useEffect, useState } from "react";

type LessonProgressResponse = {
  signedIn: boolean;
  slideCount: number;
  completedSlideIndexes: number[];
  error?: string;
};

function storageKey(courseSlug: string) {
  return `cipherquest:lesson-progress:${courseSlug}`;
}

function validIndexes(value: unknown, slideCount: number) {
  if (!Array.isArray(value)) return [];
  const indexes = [...new Set(value.filter((index): index is number =>
    typeof index === "number" && Number.isInteger(index) && index >= 0 && index < slideCount,
  ))].sort((a, b) => a - b);
  const contiguous: number[] = [];
  for (const index of indexes) {
    if (index !== contiguous.length) break;
    contiguous.push(index);
  }
  return contiguous;
}

export default function useLessonProgress(courseSlug: string, slideCount: number) {
  const [signedIn, setSignedIn] = useState(false);
  const [completedSlideIndexes, setCompletedSlideIndexes] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadVersion, setLoadVersion] = useState(0);

  useEffect(() => {
    let active = true;
    fetch(`/api/lesson-progress?courseSlug=${encodeURIComponent(courseSlug)}`, { cache: "no-store" })
      .then(async (response) => {
        const data = (await response.json()) as LessonProgressResponse;
        if (!response.ok) throw new Error(data.error ?? "Could not load lesson progress.");
        if (!active) return;
        setSignedIn(data.signedIn);
        if (data.signedIn) {
          setCompletedSlideIndexes(validIndexes(data.completedSlideIndexes, slideCount));
          setReady(true);
          return;
        }
        const guestProgress = sessionStorage.getItem(storageKey(courseSlug));
        setCompletedSlideIndexes(validIndexes(guestProgress ? JSON.parse(guestProgress) : [], slideCount));
        setReady(true);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load lesson progress.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseSlug, loadVersion, slideCount]);

  const completeSlide = useCallback(async (slideIndex: number) => {
    setError(null);
    if (!ready) {
      setError("Saved progress is not ready yet. Retry the progress check before continuing.");
      return false;
    }
    const nextIndexes = validIndexes([...completedSlideIndexes, slideIndex], slideCount);
    try {
      if (signedIn) {
        const response = await fetch("/api/lesson-progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ courseSlug, slideIndex }),
        });
        const data = (await response.json()) as LessonProgressResponse;
        if (!response.ok) throw new Error(data.error ?? "Could not save this page.");
        setCompletedSlideIndexes(validIndexes(data.completedSlideIndexes, slideCount));
      } else {
        sessionStorage.setItem(storageKey(courseSlug), JSON.stringify(nextIndexes));
        setCompletedSlideIndexes(nextIndexes);
      }
      return true;
    } catch (cause: unknown) {
      setError(cause instanceof Error ? cause.message : "Could not save this page.");
      return false;
    }
  }, [completedSlideIndexes, courseSlug, ready, signedIn, slideCount]);

  const retry = useCallback(() => {
    setLoading(true);
    setReady(false);
    setError(null);
    setLoadVersion((version) => version + 1);
  }, []);

  const isComplete = completedSlideIndexes.length === slideCount;
  const isSlideUnlocked = useCallback((index: number) => (
    index === 0 || completedSlideIndexes.includes(index - 1)
  ), [completedSlideIndexes]);

  return {
    signedIn,
    completedSlideIndexes,
    loading,
    ready,
    error,
    retry,
    isComplete,
    isSlideUnlocked,
    completeSlide,
  };
}
