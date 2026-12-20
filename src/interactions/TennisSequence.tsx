import { useEffect, useRef } from "react";
import { asset } from "../assets";

// Frame 042 is the last one with the entire ball inside the source image.
const frameCount = 43;
const frameWidth = 1240;
const frameHeight = 960;
const frameUrl = (frame: number) => asset(`tennis/${String(frame).padStart(3, "0")}.webp`);

export function TennisSequence() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current!;
    const hero = element.closest("section")!;
    const media = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)");
    let dispose: (() => void) | undefined;

    function syncMode() {
      dispose?.();
      dispose = undefined;
      if (!media.matches) return;
      const context = element.getContext("2d");
      if (!context) return;

      const controller = new AbortController();
      const downloads = new Map<number, Promise<Blob>>();
      const frames = new Map<number, ImageBitmap>();
      const decoding = new Set<number>();
      const failed = new Set<number>();
      const { signal } = controller;
      let target = 0;
      let rendered = 0;
      let direction = 1;
      let raf = 0;
      let warmup = 0;

      function download(index: number) {
        let promise = downloads.get(index);
        if (!promise) {
          promise = fetch(frameUrl(index), { signal }).then(response => {
            if (!response.ok) throw new Error(`Tennis frame ${index}: HTTP ${response.status}`);
            return response.blob();
          });
          downloads.set(index, promise);
        }
        return promise;
      }

      function schedule() {
        if (!raf && !signal.aborted) raf = requestAnimationFrame(update);
      }

      function load(index: number) {
        if (index < 0 || index >= frameCount || frames.has(index) || failed.has(index) ||
          decoding.has(index) || decoding.size >= 3) return;
        decoding.add(index);
        void download(index).then(blob => createImageBitmap(blob)).then(bitmap => {
          if (signal.aborted) {
            bitmap.close();
            return;
          }
          frames.set(index, bitmap);
          if (frames.size > 12) {
            const evict = [...frames.keys()].filter(frame => frame !== rendered)
              .sort((a, b) => Math.abs(b - target) - Math.abs(a - target))[0];
            frames.get(evict)?.close();
            frames.delete(evict);
          }
        }).catch(() => failed.add(index)).finally(() => {
          decoding.delete(index);
          schedule();
        });
      }

      function draw(index: number) {
        const bitmap = frames.get(index);
        if (!bitmap) return;
        context!.clearRect(0, 0, element.width, element.height);
        context!.drawImage(bitmap, 0, 0, element.width, element.height);
        element.dataset.frame = String(index);
        element.dataset.ready = "true";
        rendered = index;
      }

      function update() {
        raf = 0;
        if (target !== rendered) {
          if (target === 0) {
            // The poster is also frame zero, available before any decoding.
            delete element.dataset.ready;
            element.dataset.frame = "0";
            rendered = 0;
          } else draw(target);
        }
        for (const offset of [0, direction, 2 * direction, -direction, 3 * direction, -2 * direction]) {
          if (target + offset !== 0) load(target + offset);
        }
      }

      function resize() {
        const bounds = element.getBoundingClientRect();
        const ratio = Math.min(devicePixelRatio, 2);
        element.width = Math.max(1, Math.min(frameWidth, Math.round(bounds.width * ratio)));
        element.height = Math.max(1, Math.min(frameHeight, Math.round(bounds.height * ratio)));
        if (rendered) draw(rendered);
        schedule();
      }

      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse") return;
        const bounds = hero.getBoundingClientRect();
        const fraction = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
        const next = Math.round(fraction * (frameCount - 1));
        if (next === target) return;
        direction = next > target ? 1 : -1;
        target = next;
        schedule();
      }

      // Warm the compressed frame cache in small batches while keeping decoded memory bounded.
      let nextWarm = 1;
      function warm() {
        if (signal.aborted || nextWarm >= frameCount) return;
        const batch = Array.from({ length: Math.min(3, frameCount - nextWarm) }, () => nextWarm++);
        void Promise.allSettled(batch.map(download)).then(() => {
          if (!signal.aborted) warmup = window.setTimeout(warm, 50);
        });
      }

      const observer = new ResizeObserver(resize);
      observer.observe(element);
      hero.addEventListener("pointermove", move, { passive: true });
      const poster = element.previousElementSibling as HTMLImageElement;
      void poster.decode().then(warm).catch(warm);
      resize();

      dispose = () => {
        controller.abort();
        observer.disconnect();
        hero.removeEventListener("pointermove", move);
        cancelAnimationFrame(raf);
        clearTimeout(warmup);
        for (const frame of frames.values()) frame.close();
        frames.clear();
        delete element.dataset.ready;
        element.dataset.frame = "0";
      };
    }

    syncMode();
    media.addEventListener("change", syncMode);
    return () => {
      media.removeEventListener("change", syncMode);
      dispose?.();
    };
  }, []);

  return (
    <div className="hero-athlete">
      <img className="tennis-poster" src={frameUrl(0)} alt="Теннисистка с ракеткой в прыжке"
        fetchPriority="high" width={frameWidth} height={frameHeight} />
      <canvas ref={canvas} className="tennis-canvas" data-frame="0" aria-hidden="true" />
    </div>
  );
}
