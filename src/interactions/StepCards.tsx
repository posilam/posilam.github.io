import { russianText } from "../typography";
import { useId, useRef, useState } from "react";
import { asset } from "../assets";

const steps = [
  { title: "ИНТЕРЕСЫ", description: "Понимаем, что вам важно в спорте и зачем вы хотите начать." },
  { title: "ПОДБОР", description: "Предлагаем направления, которые подходят именно вам." },
  { title: "СТАРТ", description: "Находим, где попробовать и с чего удобнее начать." },
  { title: "ПОДГОТОВКА", description: "Объясняем, как все устроено,чтобы идти было спокойнее." },
];

export function StepCards() {
  const [selected, setSelected] = useState<number | null>(2);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? selected;
  const cards = useRef<HTMLDivElement>(null);
  const id = useId();
  function move(direction: number) {
    const strip = cards.current!;
    const page = Math.round(strip.scrollLeft / strip.clientWidth);
    strip.scrollTo({ left: (page + direction) * strip.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return (
    <>
    <div ref={cards} id={id} className="step-cards" style={{ "--step-divider": `url(${asset("imgVector110.svg")})` } as React.CSSProperties}>
      {steps.map(({ title, description }, index) => (
        <button type="button" className="step-card" key={title} aria-pressed={selected === index}
          data-active={active === index} data-scroll-reveal data-scroll-reveal-delay=".08"
          onClick={() => setSelected(value => value === index ? null : index)}
          onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(index); }}
          onPointerLeave={() => setHovered(null)}
          onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setHovered(index); }}
          onBlur={() => setHovered(null)}>
          <span className="step-title">{title}</span>
          <span className="step-description">{russianText(description)}</span>
          <span className="step-number" aria-hidden="true">{index + 1}</span>
        </button>
      ))}
    </div>
    <div className="mobile-step-arrows">
      <button type="button" aria-controls={id} aria-label="Предыдущие шаги" onClick={() => move(-1)}>
        <img src={asset("mobile/prev.svg")} alt="" />
      </button>
      <button type="button" aria-controls={id} aria-label="Следующие шаги" onClick={() => move(1)}>
        <img src={asset("mobile/next.svg")} alt="" />
      </button>
    </div>
    </>
  );
}
