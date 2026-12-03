import React, { useEffect, useRef, useState } from "react";

// In-memory cache of downloaded blob URLs so navigating or opening modals is instant after first load
const loadedBlobCache = new Map<string, string>();

export function getCachedImageSrc(src: string): string {
  return loadedBlobCache.get(src) ?? src;
}

interface LazyImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, "onError" | "loading"> {
  src: string;
  alt: string;
  /** Load immediately without waiting for viewport intersection (e.g., hero or open modal) */
  eager?: boolean;
  /** Classes applied to the outer wrapper box */
  containerClassName?: string;
  /** Show numeric percentage beside/inside the spinner */
  showPercentage?: boolean;
  /** Compact mode for smaller thumbnails */
  compact?: boolean;
  /** Optional callback when image fails to load */
  onError?: () => void;
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  eager = false,
  containerClassName = "",
  className = "",
  showPercentage = true,
  compact = false,
  onError,
  decoding = "async",
  referrerPolicy = "no-referrer",
  ...imgProps
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(eager);
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(
    () => loadedBlobCache.get(src) ?? null,
  );
  const [progress, setProgress] = useState<number>(() =>
    loadedBlobCache.has(src) ? 100 : 0,
  );
  const [isLoaded, setIsLoaded] = useState<boolean>(() =>
    loadedBlobCache.has(src),
  );
  const [hasError, setHasError] = useState<boolean>(false);

  // Reset state cleanly if `src` changes
  useEffect(() => {
    const cached = loadedBlobCache.get(src);
    if (cached) {
      setResolvedSrc(cached);
      setProgress(100);
      setIsLoaded(true);
      setHasError(false);
      return;
    }
    setResolvedSrc(null);
    setProgress(0);
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  // Observe intersection unless eager
  useEffect(() => {
    if (eager) {
      setIsVisible(true);
      return;
    }
    if (isVisible) return;

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, isVisible, src]);

  // Stream image with real byte-level progress when visible
  useEffect(() => {
    if (!isVisible || !src) return;
    if (loadedBlobCache.has(src)) {
      setResolvedSrc(loadedBlobCache.get(src)!);
      setProgress(100);
      setIsLoaded(true);
      return;
    }

    // Data URLs & blob URLs don't need streaming fetch
    if (src.startsWith("data:") || src.startsWith("blob:")) {
      setResolvedSrc(src);
      setProgress(100);
      return;
    }

    const controller = new AbortController();
    let isCancelled = false;
    let simulatedTimer: number | null = null;

    const startSimulatedTick = () => {
      if (simulatedTimer !== null) return;
      simulatedTimer = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 92) return prev;
          const step = prev < 50 ? 12 : prev < 80 ? 6 : 2;
          return Math.min(92, prev + step);
        });
      }, 120);
    };

    const loadWithProgress = async () => {
      try {
        startSimulatedTick();
        const response = await fetch(src, {
          signal: controller.signal,
          credentials: "same-origin",
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const contentLengthHeader = response.headers.get("content-length");
        const totalBytes = contentLengthHeader
          ? parseInt(contentLengthHeader, 10)
          : 0;

        if (!response.body || !totalBytes || Number.isNaN(totalBytes)) {
          const blob = await response.blob();
          if (isCancelled) return;
          if (simulatedTimer !== null) {
            window.clearInterval(simulatedTimer);
            simulatedTimer = null;
          }
          const objectUrl = URL.createObjectURL(blob);
          loadedBlobCache.set(src, objectUrl);
          setProgress(100);
          setResolvedSrc(objectUrl);
          return;
        }

        // Stop simulated timer once real byte streaming starts
        if (simulatedTimer !== null) {
          window.clearInterval(simulatedTimer);
          simulatedTimer = null;
        }

        const reader = response.body.getReader();
        const chunks: Uint8Array[] = [];
        let receivedBytes = 0;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (isCancelled) return;
          if (value) {
            chunks.push(value);
            receivedBytes += value.length;
            const pct = Math.min(
              99,
              Math.round((receivedBytes / totalBytes) * 100),
            );
            setProgress(pct);
          }
        }

        if (isCancelled) return;
        const mimeType =
          response.headers.get("content-type") || "image/png";
        const blob = new Blob(chunks as BlobPart[], { type: mimeType });
        const objectUrl = URL.createObjectURL(blob);
        loadedBlobCache.set(src, objectUrl);
        setProgress(100);
        setResolvedSrc(objectUrl);
      } catch (err) {
        if (isCancelled || controller.signal.aborted) return;
        // Fallback to native <img> loading (e.g. opaque cross-origin URLs)
        setResolvedSrc(src);
      } finally {
        if (simulatedTimer !== null) {
          window.clearInterval(simulatedTimer);
          simulatedTimer = null;
        }
      }
    };

    loadWithProgress();

    return () => {
      isCancelled = true;
      controller.abort();
      if (simulatedTimer !== null) {
        window.clearInterval(simulatedTimer);
      }
    };
  }, [isVisible, src]);

  const radius = compact ? 14 : 20;
  const svgSize = compact ? 38 : 52;
  const strokeWidth = compact ? 3 : 3.5;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    circumference - (Math.max(0, Math.min(100, progress)) / 100) * circumference;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${containerClassName}`}
    >
      {/* Loading Spinner & Percentage Overlay */}
      {!isLoaded && !hasError && (
        <div
          className="absolute inset-0 z-[5] flex flex-col items-center justify-center gap-2 bg-slate-100/90 dark:bg-slate-900/90 backdrop-blur-[2px] select-none pointer-events-none"
          aria-live="polite"
          aria-label={`Loading image ${progress}%`}
        >
          <div className="relative flex items-center justify-center">
            {/* Radial Progress Track + Arc */}
            <svg
              width={svgSize}
              height={svgSize}
              viewBox={`0 0 ${svgSize} ${svgSize}`}
              className="-rotate-90"
            >
              <circle
                cx={svgSize / 2}
                cy={svgSize / 2}
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                className="text-slate-300/70 dark:text-slate-700/80"
              />
              <circle
                cx={svgSize / 2}
                cy={svgSize / 2}
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="text-indigo-600 dark:text-indigo-400 transition-[stroke-dashoffset] duration-150 ease-out"
              />
            </svg>

            {/* Inner Rotating Spinner Ring */}
            <span
              className={`absolute rounded-full border-2 border-transparent border-t-indigo-500/70 dark:border-t-indigo-300/80 animate-spin ${
                compact ? "w-5 h-5" : "w-7 h-7"
              }`}
            />

            {showPercentage && (
              <span
                className={`absolute font-mono font-bold text-slate-700 dark:text-slate-200 ${
                  compact ? "text-[9px]" : "text-[11px]"
                }`}
              >
                {progress}%
              </span>
            )}
          </div>

          {!compact && (
            <span className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              {isVisible ? "Loading image…" : "Queued…"}
            </span>
          )}
        </div>
      )}

      {/* Actual Image Element (only mounts src after lazy trigger & fetch/fallback) */}
      {resolvedSrc && (
        <img
          src={resolvedSrc}
          alt={alt}
          decoding={decoding}
          referrerPolicy={referrerPolicy}
          onLoad={() => {
            setProgress(100);
            setIsLoaded(true);
          }}
          onError={() => {
            setHasError(true);
            setIsLoaded(false);
            onError?.();
          }}
          className={`${className} transition-opacity duration-300 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          {...imgProps}
        />
      )}
    </div>
  );
};
