import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Move,
  Maximize2,
} from "lucide-react";
import { getCachedImageSrc } from "./LazyImage";

export interface LightboxViewTab {
  id: string;
  label: string;
  type: "raster" | "svg";
  imageSrc?: string;
  imageAlt?: string;
  aspectRatio?: number;
  renderSvg?: () => React.ReactNode;
}

interface AtlasLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  views: LightboxViewTab[];
  activeViewId: string;
  onChangeView?: (viewId: string) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_PRESETS = [1, 1.5, 2, 3, 4] as const;

export const AtlasLightbox: React.FC<AtlasLightboxProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  views,
  activeViewId,
  onChangeView,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragOriginRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const pinchStartRef = useRef<{
    distance: number;
    zoom: number;
    panX: number;
    panY: number;
    midX: number;
    midY: number;
  } | null>(null);
  const didMoveRef = useRef(false);

  const [stageSize, setStageSize] = useState({ width: 1024, height: 680 });
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number } | null>(
    null,
  );
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const activeView = useMemo(
    () => views.find((v) => v.id === activeViewId) ?? views[0],
    [views, activeViewId],
  );

  // Reset zoom & pan when opening or switching view
  useEffect(() => {
    if (!isOpen) return;
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setNaturalSize(null);
    pointersRef.current.clear();
    dragOriginRef.current = null;
    pinchStartRef.current = null;
  }, [isOpen, activeView?.id]);

  // Measure viewport stage
  useEffect(() => {
    if (!isOpen) return;
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [isOpen]);

  const aspectRatio = useMemo(() => {
    if (activeView?.type === "raster" && naturalSize && naturalSize.height > 0) {
      return naturalSize.width / naturalSize.height;
    }
    return activeView?.aspectRatio ?? 16 / 10;
  }, [activeView, naturalSize]);

  // Fit base dimensions inside the stage cleanly at 100%
  const fitSize = useMemo(() => {
    const padX = stageSize.width < 640 ? 16 : 48;
    const padY = stageSize.height < 520 ? 16 : 40;
    const maxW = Math.max(240, stageSize.width - padX);
    const maxH = Math.max(200, stageSize.height - padY);

    let width = maxW;
    let height = width / aspectRatio;
    if (height > maxH) {
      height = maxH;
      width = height * aspectRatio;
    }
    return { width, height };
  }, [stageSize, aspectRatio]);

  const clampPan = useCallback(
    (nextX: number, nextY: number, targetZoom: number) => {
      if (targetZoom <= 1.001) {
        return { x: 0, y: 0 };
      }
      const scaledW = fitSize.width * targetZoom;
      const scaledH = fitSize.height * targetZoom;
      const maxOffsetX = Math.max(0, (scaledW - stageSize.width) / 2 + 80);
      const maxOffsetY = Math.max(0, (scaledH - stageSize.height) / 2 + 80);
      return {
        x: Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX)),
        y: Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY)),
      };
    },
    [fitSize, stageSize],
  );

  const applyZoom = useCallback(
    (targetZoom: number, focalClientX?: number, focalClientY?: number) => {
      const clampedZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, Number(targetZoom.toFixed(2))),
      );

      setZoom((prevZoom) => {
        if (clampedZoom <= 1.001) {
          setPan({ x: 0, y: 0 });
          return 1;
        }

        if (
          focalClientX !== undefined &&
          focalClientY !== undefined &&
          stageRef.current
        ) {
          const rect = stageRef.current.getBoundingClientRect();
          const offsetX = focalClientX - (rect.left + rect.width / 2);
          const offsetY = focalClientY - (rect.top + rect.height / 2);
          const ratio = clampedZoom / prevZoom;
          setPan((prevPan) =>
            clampPan(
              offsetX - (offsetX - prevPan.x) * ratio,
              offsetY - (offsetY - prevPan.y) * ratio,
              clampedZoom,
            ),
          );
        } else {
          const ratio = clampedZoom / prevZoom;
          setPan((prevPan) =>
            clampPan(prevPan.x * ratio, prevPan.y * ratio, clampedZoom),
          );
        }
        return clampedZoom;
      });
    },
    [clampPan],
  );

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Capture-phase keyboard shortcuts so Escape closes only the lightbox
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        e.stopPropagation();
        applyZoom(zoom + 0.5);
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        e.stopPropagation();
        applyZoom(zoom - 0.5);
      } else if (e.key === "0") {
        e.preventDefault();
        e.stopPropagation();
        resetView();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [isOpen, zoom, applyZoom, resetView, onClose]);

  // Smooth non-passive wheel zoom centered on pointer
  useEffect(() => {
    if (!isOpen) return;
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY;
      const factor = delta > 0 ? 1.15 : 0.87;
      applyZoom(zoom * factor, e.clientX, e.clientY);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isOpen, zoom, applyZoom]);

  if (!isOpen || !activeView) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    didMoveRef.current = false;

    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchStartRef.current = {
        distance: Math.max(10, dist),
        zoom,
        panX: pan.x,
        panY: pan.y,
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
      };
      dragOriginRef.current = null;
      setIsDragging(false);
    } else if (pointersRef.current.size === 1) {
      dragOriginRef.current = {
        x: e.clientX,
        y: e.clientY,
        panX: pan.x,
        panY: pan.y,
      };
      if (zoom > 1.001) {
        setIsDragging(true);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const scaleFactor = dist / pinchStartRef.current.distance;
      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, Number((pinchStartRef.current.zoom * scaleFactor).toFixed(2))),
      );
      setZoom(nextZoom);
      if (nextZoom <= 1.001) {
        setPan({ x: 0, y: 0 });
      } else {
        setPan(
          clampPan(
            pinchStartRef.current.panX,
            pinchStartRef.current.panY,
            nextZoom,
          ),
        );
      }
      didMoveRef.current = true;
      return;
    }

    if (
      pointersRef.current.size === 1 &&
      dragOriginRef.current &&
      zoom > 1.001
    ) {
      const dx = e.clientX - dragOriginRef.current.x;
      const dy = e.clientY - dragOriginRef.current.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        didMoveRef.current = true;
      }
      setPan(
        clampPan(
          dragOriginRef.current.panX + dx,
          dragOriginRef.current.panY + dy,
          zoom,
        ),
      );
    }
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      dragOriginRef.current = null;
      setIsDragging(false);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (zoom > 1.05) {
      resetView();
    } else {
      applyZoom(2.25, e.clientX, e.clientY);
    }
  };

  const renderedWidth = Math.round(fitSize.width * zoom);
  const renderedHeight = Math.round(fitSize.height * zoom);
  const zoomPercent = Math.round(zoom * 100);

  const lightboxNode = (
    <div
      className="fixed inset-0 z-[10050] flex flex-col bg-slate-950/95 backdrop-blur-md text-slate-100 select-none overscroll-none"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — High-Resolution Zoom Viewer`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Bar */}
      <div className="shrink-0 px-4 sm:px-6 py-3 border-b border-slate-800/90 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-white truncate">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-400 truncate">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {views.length > 1 && onChangeView && (
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-800/90 border border-slate-700/80 overflow-x-auto max-w-full">
              {views.map((view) => {
                const active = view.id === activeView.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => onChangeView(view.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-slate-300 hover:text-white hover:bg-slate-700/70"
                    }`}
                  >
                    {view.label}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            aria-label="Close zoom viewer"
          >
            <X className="w-4 h-4 sm:mr-1.5" />
            <span className="hidden sm:inline text-xs font-semibold">Close</span>
          </button>
        </div>
      </div>

      {/* Interactive Zoom & Pan Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onDoubleClick={handleDoubleClick}
        className={`relative flex-1 overflow-hidden flex items-center justify-center touch-none ${
          zoom > 1.001
            ? isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-zoom-in"
        }`}
      >
        <div
          style={{
            width: `${renderedWidth}px`,
            height: `${renderedHeight}px`,
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`,
            transition: isDragging
              ? "none"
              : "width 160ms cubic-bezier(0.16, 1, 0.3, 1), height 160ms cubic-bezier(0.16, 1, 0.3, 1), transform 160ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="shrink-0 rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/15 bg-white"
        >
          {activeView.type === "raster" && activeView.imageSrc ? (
            <img
              src={getCachedImageSrc(activeView.imageSrc)}
              alt={activeView.imageAlt || title}
              referrerPolicy="no-referrer"
              decoding="sync"
              draggable={false}
              onLoad={(e) => {
                const img = e.currentTarget;
                if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                  setNaturalSize({
                    width: img.naturalWidth,
                    height: img.naturalHeight,
                  });
                }
              }}
              className="w-full h-full object-contain block pointer-events-none"
            />
          ) : (
            <div className="w-full h-full bg-slate-50 pointer-events-none">
              {activeView.renderSvg?.()}
            </div>
          )}
        </div>

        {/* Subtle pan hint when zoomed */}
        {zoom > 1.05 && (
          <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-slate-900/80 border border-slate-700/70 text-[11px] font-medium text-slate-300 flex items-center gap-1.5 backdrop-blur-xs">
            <Move className="w-3 h-3 text-indigo-400" />
            <span>Drag to inspect details</span>
          </div>
        )}
      </div>

      {/* Bottom Zoom Controls Bar */}
      <div className="shrink-0 px-4 py-3 border-t border-slate-800/90 bg-slate-900/95 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <span className="text-[11px] text-slate-400 hidden md:inline">
          Scroll or pinch to zoom · Drag to pan · Double-click to toggle 2.25× · Esc to close
        </span>

        <div className="flex flex-wrap items-center justify-center gap-1.5 w-full md:w-auto">
          <button
            type="button"
            onClick={() => applyZoom(zoom - 0.5)}
            disabled={zoom <= MIN_ZOOM}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            aria-label="Zoom out"
            title="Zoom out (-)"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-800/90 border border-slate-700/80">
            {ZOOM_PRESETS.map((preset) => {
              const isSelected = Math.abs(zoom - preset) < 0.08;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => applyZoom(preset)}
                  className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-semibold tabular-nums whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-indigo-600 text-white"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/70"
                  }`}
                >
                  {preset === 1 ? "Fit" : `${preset}×`}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => applyZoom(zoom + 0.5)}
            disabled={zoom >= MAX_ZOOM}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            aria-label="Zoom in"
            title="Zoom in (+)"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <span className="px-2.5 py-1.5 rounded-lg bg-slate-800/70 border border-slate-700/60 text-xs font-mono font-semibold tabular-nums text-indigo-300 min-w-[58px] text-center">
            {zoomPercent}%
          </span>

          <button
            type="button"
            onClick={resetView}
            disabled={zoom <= 1.001 && pan.x === 0 && pan.y === 0}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            title="Reset zoom and pan (0)"
          >
            {zoom > 1.001 ? (
              <RotateCcw className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(lightboxNode, document.body)
    : lightboxNode;
};
