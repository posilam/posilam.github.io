import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface PointAnchor {
  section: string;
  x: number;
  y: number;
}

const clamp = (progress: number) => Math.max(0, Math.min(1, progress));

export function usePointTrails() {
  const layer = useRef<SVGSVGElement>(null);
  const connect = useRef<(start: PointAnchor, end: PointAnchor) => void>(() => {});
  const preview = useRef<(start: PointAnchor, event: PointerEvent) => void>(() => {});
  const clearPreview = useRef<() => void>(() => {});

  useEffect(() => {
    const svg = layer.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const segments = new Set<{ line: SVGLineElement; start: PointAnchor; end: PointAnchor; time: number }>();
    let pending: { start: PointAnchor; x: number; y: number; time: number } | undefined;
    let active = false;
    const guide = svg.querySelector("line")!;

    function point(anchor: PointAnchor) {
      const box = document.getElementById(anchor.section)!.getBoundingClientRect();
      return { x: box.left + box.width * anchor.x, y: box.top + box.height * anchor.y };
    }

    function draw(line: SVGLineElement, start: { x: number; y: number }, end: { x: number; y: number }) {
      line.setAttribute("x1", String(start.x));
      line.setAttribute("y1", String(start.y));
      line.setAttribute("x2", String(end.x));
      line.setAttribute("y2", String(end.y));
    }

    function dropGuide() {
      pending = undefined;
      guide.setAttribute("visibility", "hidden");
    }

    function tick() {
      if (reduced.matches) {
        for (const { line } of segments) line.remove();
        segments.clear();
        dropGuide();
      }
      const now = performance.now();
      if (pending) {
        const opacity = 1 - clamp((now - pending.time - 100) / 400);
        if (!opacity) dropGuide();
        else {
          draw(guide, point(pending.start), pending);
          guide.setAttribute("opacity", String(.32 * opacity));
          guide.setAttribute("visibility", "visible");
        }
      }
      for (const segment of segments) {
        const age = now - segment.time;
        const tail = clamp((age - 160) / 550);
        if (tail === 1) {
          segment.line.remove();
          segments.delete(segment);
          continue;
        }
        const head = clamp(age / 550);
        draw(segment.line, point(segment.start), point(segment.end));
        segment.line.setAttribute("stroke-dasharray", `${head - tail} 1`);
        segment.line.setAttribute("stroke-dashoffset", String(-tail));
        segment.line.setAttribute("visibility", "visible");
      }
      if (!segments.size && !pending) {
        gsap.ticker.remove(tick);
        active = false;
      }
    }

    function wake() {
      if (active) return;
      active = true;
      gsap.ticker.add(tick);
    }

    clearPreview.current = dropGuide;
    preview.current = (start, event) => {
      if (reduced.matches || event.pointerType !== "mouse" || event.buttons) {
        dropGuide();
        return;
      }
      pending = { start, x: event.clientX, y: event.clientY, time: performance.now() };
      wake();
    };
    connect.current = (start, end) => {
      dropGuide();
      if (reduced.matches) return;
      const line = document.createElementNS(svg.namespaceURI, "line") as SVGLineElement;
      line.setAttribute("pathLength", "1");
      line.setAttribute("visibility", "hidden");
      line.setAttribute("opacity", ".42");
      svg.appendChild(line);
      segments.add({ line, start, end, time: performance.now() });
      wake();
    };
    return () => {
      gsap.ticker.remove(tick);
      dropGuide();
      for (const { line } of segments) line.remove();
    };
  }, []);

  return { layer, connect, preview, clearPreview };
}
