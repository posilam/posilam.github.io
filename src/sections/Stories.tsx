import { Gallery } from "../interactions/Gallery";
import "./Stories.css";

export function Stories() {
  return (
    <section className="design-section" id="istorii" aria-label="Истории новичков">
        <p className="stories-layer-1" data-node-id="1096:17981" data-scroll-reveal>
          истории
        </p>
        <p className="stories-layer-2" data-node-id="1096:17982" data-scroll-reveal data-scroll-reveal-delay=".05">
          новичков
        </p>
        <Gallery />
    </section>
  );
}
