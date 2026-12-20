import { useEffect, useRef } from "react";
import source from "../../public/assets/imgVector107.svg?raw";

const original = new DOMParser().parseFromString(source, "image/svg+xml").documentElement;
const outline = original.querySelector("path")!;
const contour = outline.getAttribute("d")!;

const tipStart = contour.lastIndexOf("M");
const tip = contour.slice(tipStart);
const [first, ...continuation] = contour.slice(0, tipStart).split("M").slice(1);
// Figma splits the shaft at the loop crossing. Its segments share the same endpoints.
const shaft = `M${first}${continuation.map(segment => segment.slice(segment.indexOf("C")).replace(/Z$/, "")).join("")}`;

export function ContactArrow() {
  const arrow = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = arrow.current!;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting && entry.intersectionRatio > 0);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={arrow}
      className="contact-layer-44 contact-arrow"
      aria-hidden="true"
      width={original.getAttribute("width") ?? undefined}
      height={original.getAttribute("height") ?? undefined}
      viewBox={original.getAttribute("viewBox") ?? undefined}
      preserveAspectRatio="none"
      overflow="visible"
      fill="none"
      stroke={outline.getAttribute("stroke") ?? undefined}
      strokeWidth={outline.getAttribute("stroke-width") ?? undefined}
      strokeLinecap="round"
    >
      <path className="contact-arrow-static" d={contour} />
      <g className="contact-arrow-motion">
        <path className="contact-arrow-shaft" d={shaft} pathLength={1} />
        <path className="contact-arrow-tip" d={tip} pathLength={1} />
      </g>
    </svg>
  );
}
