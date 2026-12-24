import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePointTrails } from "./PointTrails";
import { originalPoints } from "../pointsData";

const blocked = "a, button, input, textarea, select, label, summary, [role=button], [contenteditable], [data-no-point]";
const referenceSize: Record<string, [number, number]> = {
  nachalo: [1440, 930], "o-nas": [1440, 1154], preimushchestva: [1440, 969],
  "kak-rabotaem": [1440, 1014], istorii: [1440, 859], voprosy: [1447, 861],
  kontakt: [1449, 1053], kontakty: [1440, 298],
};

interface Point {
  id: string;
  section: string;
  x: number;
  y: number;
  image?: string;
  originalNumber?: number;
}

// Each mobile position follows a content box, including the individual FAQ rows.
type Anchor = [selector: string, x: number, y: number, dx?: number, dy?: number];
const mobileAnchors: Record<string, Anchor[]> = {
  nachalo: [
    [".hero-visual", .16, .40], [".hero-visual", .64, .86], [".hero-visual", .88, .97],
    [".hero-visual", .09, .11],
  ],
  "o-nas": [
    [".about-layer-2", .05, .6], [".about-layer-11", 0, .45, -16],
    [".about-mobile-photo", .05, 0], [".about-mobile-photo", .86, 1],
    [".about-mobile-photo", .92, .17], [".about-mobile-photo", .94, .94], [".about-mobile-photo", .90, .90],
  ],
  "kak-rabotaem": [[".step-cards", .48, 0, 0, -18]],
  istorii: [
    [".story-photo", .07, 0, 0, -12], [".story-photo", .94, 1],
    [".story-thumbnails", .92, 1, 0, 11], [".story-arrows", .94, .60],
  ],
  voprosy: [
    [".faq-heading", .93, 0, 0, -15], [".faq-item:nth-child(1)", 1, 0, 12, 17],
    [".faq-item:nth-child(2)", 1, 0, 12, 17], [".faq-item:nth-child(3)", 1, 0, 12, 17],
    [".faq-item:nth-child(4)", 1, 0, 12, 17],
  ],
  kontakt: [
    [".contact-layer-42", 1, 0, 20, 7], [".contact-layer-1", .84, 0, 0, -14],
    [".application-form", 1, 1, -2, 27], [".application-form", .89, 1, 0, 35],
  ],
  kontakty: [
    [".footer-layer-12", .87, 1, 0, 19], [".footer-navigation", .88, .3],
    [".footer-navigation", .48, 1, 0, 13], [".footer-layer-1", .74, 0, 0, -22],
  ],
};
const mobileLayout = "(max-width: 900px)";

// The poster numbers some markers in a different order than their vertical positions.
const figmaNumbers: Record<string, (number | undefined)[]> = {
  nachalo: [1, 2, 3, 4], "o-nas": [5, 6, 7, 8], "kak-rabotaem": [9],
  istorii: [10, 11, 13, 12], voprosy: [14, 15, 16, 17, 18],
  kontakt: [19, 20, 22, 21], kontakty: [23, 24, 25, 26],
};

const originals: Point[] = Object.entries(originalPoints).flatMap(([section, points]) =>
  points.map(({ x, y, image, numbered }, index) => ({
    id: `${section}-${index}`, section, x: x / referenceSize[section][0],
    y: y / referenceSize[section][1], image,
    originalNumber: numbered ? figmaNumbers[section]?.[index] : undefined,
  })),
);

export function Points({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const trails = usePointTrails();
  const lastPoint = useRef<Point | null>(null);
  const connectionTimeout = useRef<ReturnType<typeof window.setTimeout> | null>(null);
  const gesture = useRef<{ id: number; x: number; y: number; scrollX: number; scrollY: number } | null>(null);
  const [custom, setCustom] = useState<Point[]>([]);
  const [cursor, setCursor] = useState<{ section: string; x: number; y: number } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [mobilePoints, setMobilePoints] = useState<Point[] | null>(null);
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [bounds, setBounds] = useState<Record<string, DOMRect>>({});

  useEffect(() => () => {
    if (connectionTimeout.current !== null) window.clearTimeout(connectionTimeout.current);
    lastPoint.current = null;
  }, []);

  useEffect(() => {
    const root = page.current;
    if (!root) return;
    const targets = [...root.querySelectorAll<HTMLElement>("[data-scroll-reveal]")];
    const pending = new Set(targets);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;
    let sectionObserver: IntersectionObserver | null = null;
    const reveal = (target: HTMLElement) => {
      if (!pending.delete(target)) return;
      target.dataset.scrollRevealed = "true";
      observer?.unobserve(target);
    };
    const revealAll = () => targets.forEach(reveal);
    const observe = () => {
      observer?.disconnect();
      sectionObserver?.disconnect();
      if (preference.matches || !("IntersectionObserver" in window)) {
        revealAll();
        return;
      }
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= .06) reveal(entry.target as HTMLElement);
        });
      }, { threshold: .06, rootMargin: `0px 0px -${Math.round(window.innerHeight * .2)}px 0px` });
      pending.forEach(target => observer?.observe(target));

      const sections = [...root.querySelectorAll<HTMLElement>(".design-section")];
      sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const section = entry.target as HTMLElement;
          const visibleHeight = entry.intersectionRect.height;
          const relevantHeight = Math.min(entry.boundingClientRect.height, window.innerHeight);
          if (entry.isIntersecting && relevantHeight > 0 && visibleHeight / relevantHeight >= .6) {
            targets.filter(target => section.contains(target)).forEach(reveal);
            sectionObserver?.unobserve(section);
          }
        });
      }, { threshold: Array.from({ length: 21 }, (_, index) => index / 20) });
      sections.forEach(section => sectionObserver?.observe(section));
    };
    const revealPassed = () => {
      pending.forEach(target => {
        if (target.getBoundingClientRect().bottom <= 0) reveal(target);
      });
    };
    observe();
    window.addEventListener("resize", observe);
    window.addEventListener("scroll", revealPassed, { passive: true });
    preference.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      sectionObserver?.disconnect();
      window.removeEventListener("resize", observe);
      window.removeEventListener("scroll", revealPassed);
      preference.removeEventListener("change", observe);
    };
  }, []);

  useLayoutEffect(() => {
    const root = page.current!;
    const elements = [...root.querySelectorAll<HTMLElement>(".design-section")];
    const media = matchMedia(mobileLayout);
    const measure = () => {
      const next = Object.fromEntries(elements.map(element => [element.id, element.getBoundingClientRect()]));
      setBounds(next);
      setMobilePoints(media.matches ? originals.map(point => {
        const index = Number(point.id.slice(point.id.lastIndexOf("-") + 1));
        const anchor = mobileAnchors[point.section]?.[index];
        const section = elements.find(element => element.id === point.section);
        const box = next[point.section];
        if (!anchor || !section || !box?.width || !box.height) return point;
        const [selector, x, y, dx = 0, dy = 0] = anchor;
        const target = section.querySelector(selector)?.getBoundingClientRect();
        if (!target) return point;
        return {
          ...point,
          x: Math.max(10, Math.min(box.width - 10, target.left - box.left + x * target.width + dx)) / box.width,
          y: Math.max(10, Math.min(box.height - 10, target.top - box.top + y * target.height + dy)) / box.height,
        };
      }) : null);
    };
    const measureViewport = () => {
      const next = Object.fromEntries(elements.map(element => [element.id, element.getBoundingClientRect()]));
      setBounds(previous => {
        const changed = elements.some(element => {
          const before = previous[element.id];
          const after = next[element.id];
          return !before || before.left !== after.left || before.top !== after.top ||
            before.width !== after.width || before.height !== after.height;
        });
        return changed ? next : previous;
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    for (const element of elements) {
      observer.observe(element);
      element.tabIndex = 0;
      element.setAttribute("aria-describedby", "points-instructions");
    }
    setSections(elements);
    for (const [section, anchors] of Object.entries(mobileAnchors)) {
      for (const [selector] of anchors) {
        const element = root.querySelector(`#${section} ${selector}`);
        if (element) observer.observe(element);
      }
    }
    measure();
    media.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measureViewport, { passive: true });
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measureViewport);
    };
  }, []);

  const blockedTarget = (target: Element) => target.closest(mobilePoints ? `${blocked}, [data-no-point-mobile], p, h1, h2, h3` : blocked);

  function begin(event: PointerEvent<HTMLDivElement>) {
    gesture.current = null;
    trails.clearPreview.current();
    if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element) || blockedTarget(event.target)) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, scrollX, scrollY };
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    gesture.current = null;
    if (!start || start.id !== event.pointerId || start.scrollX !== scrollX || start.scrollY !== scrollY ||
      Math.hypot(event.clientX - start.x, event.clientY - start.y) > 7 || getSelection()?.toString()) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const section = target?.closest<HTMLElement>(".design-section");
    if (!section || (target && blockedTarget(target))) return;
    place(section, event.clientX, event.clientY);
  }

  function place(section: HTMLElement, clientX: number, clientY: number) {
    const box = section.getBoundingClientRect();
    const radius = 9.5 * (box.width / section.offsetWidth);
    const overlapsControl = [...section.querySelectorAll(blocked)].some(control => {
      const style = getComputedStyle(control);
      const rect = control.getBoundingClientRect();
      return style.visibility === "visible" && rect.width && rect.height &&
        clientX + radius >= rect.left && clientX - radius <= rect.right &&
        clientY + radius >= rect.top && clientY - radius <= rect.bottom;
    });
    const overlapsPoint = points.some(point => point.section === section.id &&
      Math.hypot(clientX - box.left - point.x * box.width, clientY - box.top - point.y * box.height) < radius * 2);
    if (overlapsControl || overlapsPoint || clientX < box.left + radius || clientX > box.right - radius ||
      clientY < box.top + radius || clientY > box.bottom - radius) return false;
    const next = {
      id: crypto.randomUUID(), section: section.id,
      x: (clientX - box.left) / box.width, y: (clientY - box.top) / box.height,
    };
    if (connectionTimeout.current !== null) window.clearTimeout(connectionTimeout.current);
    if (lastPoint.current) trails.connect.current(lastPoint.current, next);
    lastPoint.current = next;
    setCustom(previous => [...previous, next]);
    connectionTimeout.current = window.setTimeout(() => {
      lastPoint.current = null;
      trails.clearPreview.current();
      connectionTimeout.current = null;
    }, 1000);
    return true;
  }

  function handleKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const section = event.target;
    if (!(section instanceof HTMLElement) || !section.matches(".design-section")) return;
    if (event.key === "Escape" && cursor) {
      setCursor(null);
      setAnnouncement("");
      return;
    }
    const box = section.getBoundingClientRect();
    if (event.key === "Enter") {
      event.preventDefault();
      if (cursor?.section === section.id) {
        const placed = place(section, box.left + cursor.x * box.width, box.top + cursor.y * box.height);
        setAnnouncement(placed ? "Точка добавлена." : "Выберите свободное место стрелками.");
        if (placed) setCursor(null);
      } else {
        const visibleMiddle = (Math.max(0, box.top) + Math.min(innerHeight, box.bottom)) / 2;
        setCursor({ section: section.id, x: .5, y: (visibleMiddle - box.top) / box.height });
        setAnnouncement("Переместите точку стрелками и нажмите Enter.");
      }
      return;
    }
    if (!cursor || cursor.section !== section.id || !event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const step = event.shiftKey ? 60 : 16;
    const dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0;
    const dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0;
    const x = Math.max(.035, Math.min(.965, cursor.x + dx / box.width));
    const y = Math.max(.02, Math.min(.98, cursor.y + dy / box.height));
    const screenY = box.top + y * box.height;
    if (screenY < 40 || screenY > innerHeight - 40) window.scrollBy({ top: dy, behavior: "instant" });
    setCursor({ ...cursor, x, y });
  }

  const points = [...(mobilePoints ?? originals), ...custom].filter(point => bounds[point.section]);
  const position = (point: Point, axis: "x" | "y") => (
    axis === "x" ? bounds[point.section].left + bounds[point.section].width * point.x
      : bounds[point.section].top + bounds[point.section].height * point.y
  );
  const numbered = points.filter(point => !point.image || point.originalNumber !== undefined).sort((a, b) => (
    position(a, "y") - position(b, "y") || position(a, "x") - position(b, "x") || a.id.localeCompare(b.id)
  ));
  const numbers = new Map(numbered.map((point, index) => [point.id, mobilePoints || custom.length ? index + 1 : point.originalNumber]));

  return (
    <div className="site-page" ref={page} onPointerDown={begin} onPointerUp={finish}
      onKeyDown={handleKeyboard} onBlur={event => {
        if (event.target instanceof HTMLElement && event.target.matches(".design-section")) setCursor(null);
      }}
      onPointerLeave={() => trails.clearPreview.current()}
      onPointerMove={event => {
        if (lastPoint.current && event.target instanceof Node && page.current?.contains(event.target)) {
          trails.preview.current(lastPoint.current, event.nativeEvent);
        }
        const start = gesture.current;
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 7) gesture.current = null;
      }} onPointerCancel={() => {
        gesture.current = null;
        trails.clearPreview.current();
      }}>
      {createPortal(
        <svg ref={trails.layer} className="point-trails" aria-hidden="true">
          <defs>
            <mask id="point-trail-cutouts" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect x="0" y="0" width="100%" height="100%" fill="white" />
              {points.map(point => (
                <circle key={point.id} cx={position(point, "x")} cy={position(point, "y")} r="10" fill="black" />
              ))}
            </mask>
          </defs>
          <line visibility="hidden" />
        </svg>,
        document.body,
      )}
      <p className="visually-hidden" id="points-instructions">Нажмите Enter, чтобы выбрать место для новой точки.</p>
      <p className="visually-hidden" role="status">{announcement}</p>
      {children}
      {sections.map(section => createPortal(
        <div className="point-layer" aria-hidden="true">
          {cursor?.section === section.id && (
            <span className="point-cursor" style={{ left: `${cursor.x * 100}%`, top: `${cursor.y * 100}%` }} />
          )}
          {points.filter(point => point.section === section.id).map(point => (
            <span className="page-point" key={point.id} data-personal={!point.image} data-numbered={numbers.has(point.id)}
              style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%` }}>
              <span className="point-dot" />
              {numbers.has(point.id) && <span className="point-number" key={numbers.get(point.id)}>{numbers.get(point.id)}</span>}
            </span>
          ))}
        </div>,
        section,
        section.id,
      ))}
    </div>
  );
}
