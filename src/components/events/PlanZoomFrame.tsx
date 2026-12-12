// Zoom and pan frame for the rebuilt venue plans.
//
// A venue plan is read close up — a room name, a lockup, a door — so the plan
// needs to be magnified and dragged without leaving the page. Wheel and pinch
// zoom are anchored on the cursor, the buttons zoom about the centre, and the
// frame can be opened full screen. The ground stays a solid brand token; no
// artwork is used as a background.

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2, Minus, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/design-system/element";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const MIN_ZOOM = 1;
const MAX_ZOOM = 8;

const pill =
  "size-8 p-0 rounded-md border-border bg-background text-foreground shadow-sm hover:bg-muted";

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export type PlanZoomFrameProps = {
  children: React.ReactNode;
  /** Read out beside the controls, e.g. "Ground floor". */
  label: string;
  className?: string;
  /** "above" keeps the buttons in their own row so they never cover the artwork. */
  controls?: "overlay" | "above";
};

export function PlanZoomFrame({ children, label, className, controls = "overlay" }: PlanZoomFrameProps) {
  const [full, setFull] = useState(false);
  return (
    <>
      <ZoomSurface label={label} className={className} onFull={() => setFull(true)} full={false} controls={controls}>
        {children}
      </ZoomSurface>
      <Dialog open={full} onOpenChange={setFull}>
        <DialogContent aria-describedby={undefined} className="h-[96dvh] w-[96vw] max-w-none gap-0 p-2 sm:max-w-none">
          <DialogTitle className="sr-only">{label} plan, full screen</DialogTitle>
          <ZoomSurface label={label} full controls={controls} className={controls === "above" ? "flex h-full min-h-0 flex-col-reverse [&>div:first-child]:min-h-0 [&>div:first-child]:flex-1" : "h-full min-h-0"}>
            {children}
          </ZoomSurface>
        </DialogContent>
      </Dialog>
    </>
  );
}

function ZoomSurface({
  children,
  label,
  className,
  onFull,
  full,
  controls = "overlay",
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
  onFull?: () => void;
  full: boolean;
  controls?: "overlay" | "above";
}) {
  const frame = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const reset = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  // Zoom about a point, keeping whatever sits under it still.
  const zoomAt = useCallback((next: number, px: number, py: number) => {
    setZoom((z) => {
      const to = clamp(next, MIN_ZOOM, MAX_ZOOM);
      const k = to / z;
      setOffset((o) => {
        if (to === MIN_ZOOM) return { x: 0, y: 0 };
        return { x: px - (px - o.x) * k, y: py - (py - o.y) * k };
      });
      return to;
    });
  }, []);

  const wheel = useRef((e: WheelEvent) => {
    void e;
  });
  wheel.current = (e: WheelEvent) => {
    const el = frame.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1);
    zoomAt(zoom * Math.exp(-dy * 0.0018), e.clientX - rect.left, e.clientY - rect.top);
  };

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    // React's onWheel is passive, so the page would scroll behind the plan.
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      wheel.current(e);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const centreZoom = (factor: number) => {
    const el = frame.current;
    const rect = el?.getBoundingClientRect();
    zoomAt(zoom * factor, (rect?.width ?? 0) / 2, (rect?.height ?? 0) / 2);
  };

  return (
    <div className={`relative ${controls === "above" && !full ? "flex flex-col-reverse" : ""} ${className ?? ""}`}>
      <div
        ref={frame}
        className={`relative overflow-hidden bg-muted ${full ? "h-full" : ""} ${
          zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""
        }`}
        style={{ touchAction: "none" }}
        onPointerDown={(e) => {
          if (zoom <= 1) return;
          drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          setOffset({ x: d.ox + (e.clientX - d.x), y: d.oy + (e.clientY - d.y) });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onDoubleClick={(e) => {
          const rect = frame.current?.getBoundingClientRect();
          if (!rect) return;
          if (zoom > 1) return reset();
          zoomAt(2.5, e.clientX - rect.left, e.clientY - rect.top);
        }}
      >
        <div
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
            transformOrigin: "0 0",
          }}
          className={full ? "flex h-full items-center justify-center [&>div]:h-full [&>div]:w-full [&_svg]:h-full! [&_svg]:w-full! [&_img]:h-full! [&_img]:w-full! [&_img]:object-contain" : ""}
        >
          {children}
        </div>
      </div>

      <div className={controls === "above" ? `flex shrink-0 items-center gap-1.5 pb-2 ${full ? "justify-start" : "justify-end"}` : `absolute top-3 flex items-center gap-1.5 ${full ? "left-3" : "right-3"}`}>
        <span className="rounded-md bg-background px-2.5 py-1 font-mono text-xs font-semibold text-muted-foreground shadow-sm">
          {zoom.toFixed(1)}×
        </span>
        <Button
          type="button"
          variant="outline" size="icon" title="Zoom out"
          className={pill}
          aria-label={`Zoom out of the ${label} plan`}
          onClick={() => centreZoom(1 / 1.4)}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="outline" size="icon" title="Zoom in"
          className={pill}
          aria-label={`Zoom into the ${label} plan`}
          onClick={() => centreZoom(1.4)}
        >
          <Plus className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="outline" className={pill} title="Reset view" aria-label="Reset the view" onClick={reset}>
          <RotateCcw className="h-4 w-4" />
        </Button>
        {onFull ? (
          <Button
            type="button"
            variant="outline" size="icon"
            className={pill}
            aria-label={`Open the ${label} plan full screen`}
            title="Enlarge map"
            onClick={onFull}
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
