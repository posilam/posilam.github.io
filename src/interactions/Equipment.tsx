import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { asset } from "../assets";

// The view boxes fit the visible silhouettes and keep each item centered.
const equipment = [
  { filename: "imgImage495.webp", size: [1350, 964], viewBox: "203 152 966 669" },
  { filename: "basketball.webp", size: [511, 505], viewBox: "64 58 378 389" },
  { filename: "gear-skate.webp", size: [480, 467], viewBox: "0 0 480 467" },
  { filename: "gloves.webp", size: [497, 495], viewBox: "27 42 440 413" },
  { filename: "gear-rope.webp", size: [480, 364], viewBox: "0 0 480 364" },
  { filename: "dumbbell.webp", size: [498, 496], viewBox: "9 75 476 389" },
  { filename: "gear-helmet.webp", size: [480, 442], viewBox: "0 0 480 442" },
  { filename: "volleyball.webp", size: [511, 512], viewBox: "48 54 395 404" },
  { filename: "gear-goggles.webp", size: [480, 201], viewBox: "0 0 480 201" },
  { filename: "yoga.webp", size: [506, 512], viewBox: "0 75 487 381" },
];
const backgroundEquipment = [
  { filename: "mobile/benefits.png", size: [1484, 1060], viewBox: "223 167 1062 735" },
  equipment[1], equipment[2], equipment[3], equipment[5],
];

export function Equipment() {
  const cursor = useRef<HTMLDivElement>(null);
  const [background, setBackground] = useState(0);

  useEffect(() => {
    const element = cursor.current!;
    const section = element.closest("section")!;
    const media = gsap.matchMedia();
    media.add("(max-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      let timer: number | undefined;
      const observer = new IntersectionObserver(([entry]) => {
        window.clearInterval(timer);
        if (entry.isIntersecting) {
          timer = window.setInterval(() => setBackground(index => (index + 1) % backgroundEquipment.length), 850);
        }
      }, { threshold: .12 });
      observer.observe(section);
      return () => {
        observer.disconnect();
        window.clearInterval(timer);
      };
    });
    media.add("(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const x = gsap.quickTo(element, "x", { duration: .14, ease: "power2.out" });
      const y = gsap.quickTo(element, "y", { duration: .14, ease: "power2.out" });
      const tags = [...section.querySelectorAll<HTMLElement>(".benefit-tag")].map((tag, index) => ({
        x: gsap.quickTo(tag, "x", { duration: .48, ease: "power2.out" }),
        y: gsap.quickTo(tag, "y", { duration: .48, ease: "power2.out" }),
        depth: [8, -11, 6, 14, -9][index],
      }));
      let previous: PointerEvent | undefined;
      let distance = 0;
      let lastChange = 0;
      let index = 0;
      let speed = 0;

      function hide() {
        delete section.dataset.equipmentCursor;
        previous = undefined;
        distance = 0;
        speed = 0;
      }

      function leave() {
        hide();
        for (const tag of tags) {
          tag.x(0);
          tag.y(0);
        }
      }

      function move(event: PointerEvent) {
        if (event.pointerType !== "mouse") {
          leave();
          return;
        }
        const bounds = section.getBoundingClientRect();
        const mx = 2 * (event.clientX - bounds.left) / bounds.width - 1;
        const my = 2 * (event.clientY - bounds.top) / bounds.height - 1;
        for (const tag of tags) {
          tag.x(mx * tag.depth);
          tag.y(my * tag.depth);
        }
        if ((event.target as Element).closest("a, button, input, textarea, select, [tabindex]:not(section), [contenteditable]")) {
          hide();
          return;
        }
        const parent = element.parentElement!;
        const parentBounds = parent.getBoundingClientRect();
        const scale = parentBounds.width / parent.offsetWidth;
        const nextX = (event.clientX - parentBounds.left) / scale;
        const nextY = (event.clientY - parentBounds.top) / scale;
        if (!previous) {
          x(nextX, nextX);
          y(nextY, nextY);
          section.dataset.equipmentCursor = "true";
        } else {
          x(nextX);
          y(nextY);
          const elapsed = event.timeStamp - previous.timeStamp;
          const movement = Math.hypot(event.clientX - previous.clientX, event.clientY - previous.clientY);
          speed = speed * .65 + Math.min(3, movement / Math.max(elapsed, 8)) * .35;
          distance += movement;
          if (elapsed < 250 && distance >= 100 - speed * 22 && event.timeStamp - lastChange >= 100) {
            element.children[index].removeAttribute("data-current");
            index = (index + 1) % equipment.length;
            element.children[index].setAttribute("data-current", "");
            distance = 0;
            lastChange = event.timeStamp;
          }
        }
        previous = event;
      }

      section.addEventListener("pointermove", move);
      section.addEventListener("pointerleave", leave);
      section.addEventListener("pointercancel", leave);
      return () => {
        hide();
        section.removeEventListener("pointermove", move);
        section.removeEventListener("pointerleave", leave);
        section.removeEventListener("pointercancel", leave);
      };
    });
    return () => media.revert();
  }, []);

  return (
    <>
      <div className="equipment-stage" aria-hidden="true">
        <img src={asset(equipment[0].filename)} alt="" data-current="true" />
      </div>
      <div className="equipment-background" data-item={background} aria-hidden="true">
        {backgroundEquipment.map(({ filename, size: [width, height], viewBox }, index) => (
          <svg key={filename} viewBox={viewBox} data-current={background === index} focusable="false">
            <image href={asset(filename)} width={width} height={height} />
          </svg>
        ))}
      </div>
      <div className="equipment-cursor" ref={cursor} aria-hidden="true">
        {equipment.map(({ filename, size: [width, height], viewBox }, index) => (
          <svg key={filename} viewBox={viewBox} data-current={index === 0 ? "" : undefined} focusable="false">
            <image href={asset(filename)} width={width} height={height} />
          </svg>
        ))}
      </div>
    </>
  );
}
