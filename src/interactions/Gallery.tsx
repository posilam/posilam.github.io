import { useEffect, useRef, useState, type PointerEvent } from "react";
import { asset } from "../assets";
import { categories, stories, type Category } from "../storyData";
import { FlipGlyph } from "./FlipGlyph";
import { StoryCopy } from "./StoryCopy";

const thumbnailCrops: Record<number, [string, string, string, string]> = {
  242: ["209.9%", "201.09%", "-69.7%", "-41.57%"],
  244: ["160.6%", "144.29%", "-23.26%", "-19.29%"],
  245: ["209.55%", "227.89%", "-54.85%", "-53.19%"],
};

const photoUrl = (photo: number) => asset(`imgRectangle${photo}.webp`);

const selectStories = (category: Category) => category === "Все" ? stories : stories.filter(story => story.category === category);
const loaded = new Map<number, Promise<void>>();

function preload(photo: number) {
  let ready = loaded.get(photo);
  if (!ready) {
    const image = new Image();
    image.src = photoUrl(photo);
    ready = image.decode().catch(() => { loaded.delete(photo); });
    loaded.set(photo, ready);
  }
  return ready;
}

export function Gallery() {
  const [{ category, index, outgoing, outgoingCopy, direction, transition }, setSlide] = useState({
    category: "Все" as Category, index: 3, outgoing: undefined as number | undefined,
    outgoingCopy: undefined as (typeof stories)[number] | undefined, direction: 1, transition: 0,
  });
  const intent = useRef({ category, index, token: 0 });
  useEffect(() => {
    return () => { intent.current.token++; };
  }, []);
  const swipe = useRef<{ pointer: number; x: number; y: number } | null>(null);
  const thumbnails = useRef<HTMLDivElement>(null);
  const selection = selectStories(category);
  const current = selection[index];
  const format = (value: number) => String(value).padStart(2, "0");

  useEffect(() => {
    const strip = thumbnails.current!;
    const active = strip.querySelector<HTMLElement>('[aria-current="true"]');
    if (!active) return;
    if (matchMedia("(max-width: 900px)").matches) {
      strip.scrollLeft = active.offsetLeft;
      return;
    }
    if (active.offsetLeft < strip.scrollLeft) strip.scrollLeft = active.offsetLeft;
    const overflow = active.offsetLeft + active.offsetWidth - strip.scrollLeft - strip.clientWidth;
    if (overflow > 0) strip.scrollLeft += overflow;
  }, [category, index]);

  useEffect(() => {
    for (const offset of [-1, 1]) {
      const neighbor = selection[(index + offset + selection.length) % selection.length];
      if (neighbor) void preload(neighbor.photo);
    }
  }, [category, index]);

  async function select(nextCategory: Category, nextIndex: number, nextDirection: number) {
    const token = intent.current.token + 1;
    intent.current = { category: nextCategory, index: nextIndex, token };
    const next = selectStories(nextCategory)[nextIndex];
    if (next) await preload(next.photo);
    if (intent.current.token !== token) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSlide(previous => {
      if (previous.category === nextCategory && previous.index === nextIndex) return previous;
      const last = selectStories(previous.category)[previous.index];
      return {
        category: nextCategory, index: nextIndex, direction: nextDirection,
        transition: previous.transition + 1,
        outgoing: !reduced && next && last?.photo !== next.photo ? last?.photo : undefined,
        outgoingCopy: reduced ? undefined : last,
      };
    });
  }

  function move(direction: number) {
    const { category, index } = intent.current;
    const size = selectStories(category).length;
    if (size) void select(category, (index + direction + size) % size, direction);
  }

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    swipe.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || start.pointer !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 38 && Math.abs(x) > Math.abs(y) * 1.4) move(x < 0 ? 1 : -1);
  }

  return (
    <div className="gallery" onKeyDown={event => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }}>
      {current ? <div className="story-slide" aria-live="polite">
        <div className="story-photo" data-scroll-reveal data-scroll-reveal-delay=".06" data-photo={current.photo} data-direction={direction < 0 ? "back" : "forward"}
          data-no-point-mobile onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={() => { swipe.current = null; }}>
          {outgoing !== undefined && (
            <div className="story-frame story-frame-outgoing" key={`out-${transition}`} data-sasha={outgoing === 244} aria-hidden="true">
              <img src={photoUrl(outgoing)} alt="" />
            </div>
          )}
          <div className="story-frame" key={transition} data-wipe={outgoing !== undefined} data-sasha={current.photo === 244}
            onAnimationEnd={event => {
              if (event.animationName !== "story-wipe") return;
              setSlide(previous => previous.transition === transition ? { ...previous, outgoing: undefined } : previous);
            }}>
            <img src={photoUrl(current.photo)} alt={current.category} />
          </div>
        </div>
        <StoryCopy key={transition} current={current} previous={outgoingCopy}
          animate={transition > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches} />
        <p className="story-name" data-scroll-reveal key={`name-${current.photo}`}>{current.name.slice(0, -1)}<FlipGlyph>{current.name.slice(-1)}</FlipGlyph><sup>{current.age}</sup></p>
      </div> : <p className="story-empty" role="status">В этой категории пока нет историй.</p>}
      <div className="story-arrows" data-scroll-reveal hidden={!current}>
        <button type="button" aria-label="Предыдущая история" onClick={() => move(-1)}><img alt="" src={asset("imgVector90.svg")} /></button>
        <button type="button" aria-label="Следующая история" onClick={() => move(1)}><img alt="" src={asset("imgVector49.svg")} /></button>
      </div>
      <div className="story-categories" data-scroll-reveal aria-label="Виды спорта">
        {categories.map((name, value) => (
          <span key={name}>
            {value > 0 && <span aria-hidden="true" className="story-separator"> / </span>}
            <button type="button" aria-pressed={category === name} data-current={category === name}
              onClick={() => {
                if (category !== name) {
                  void select(name, 0, 1);
                }
              }}>{name}</button>
          </span>
        ))}
      </div>
      <p className="story-counter" data-scroll-reveal aria-live="polite">(<i>{format(current ? index + 1 : 0)}/{format(selection.length)}</i>)</p>
      <div className="story-thumbnails" data-scroll-reveal ref={thumbnails} aria-label="Миниатюры историй">
        {selection.map((story, position) => {
          const [width, height, left, top] = thumbnailCrops[story.photo] ?? [];
          const figmaWidth = [243, 245, 252, 250].includes(story.photo) ? "88px" : "87px";
          return (
            <button type="button" key={story.photo} aria-label={`История ${position + 1}: ${story.name}`}
              aria-current={position === index ? "true" : undefined}
              style={{ "--thumbnail-width": figmaWidth } as React.CSSProperties} onClick={() => { void select(category, position, position < intent.current.index ? -1 : 1); }}>
              <img src={photoUrl(story.photo)} alt="" loading="lazy"
                style={width ? { width, height, left, top, position: "absolute" } : undefined} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
