import { Children, useEffect, useRef, type ReactNode } from "react";

// The original nine pictures span -60° to +60° in 15° steps.
const arcOrder = [8, 6, 4, 2, 0, 1, 3, 5, 7];
const slots = Array.from({ length: 24 }, (_, index) => index - 12);

export function ContactPhotoWheel({ children }: { children: ReactNode }) {
  const wheel = useRef<HTMLDivElement>(null);
  const pictures = Children.toArray(children);

  useEffect(() => {
    const element = wheel.current!;
    const section = element.closest("section")!;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="contact-arc" data-scroll-reveal data-scroll-reveal-delay=".06" aria-hidden="true">
      <div className="contact-wheel" ref={wheel}>
        {slots.map(slot => {
          const index = ((slot + 4) % arcOrder.length + arcOrder.length) % arcOrder.length;
          return (
            <div className={`contact-wheel-slot${Math.abs(slot) > 4 ? " contact-wheel-repeat" : ""}`} key={slot}
              style={{ rotate: `${slot * 15}deg` }}>
              {pictures[arcOrder[index]]}
            </div>
          );
        })}
      </div>
    </div>
  );
}
