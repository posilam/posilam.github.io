import { Accordion } from "../interactions/Accordion";
import "./FAQ.css";

export function FAQ() {
  return (
    <section className="design-section" id="voprosy" aria-label="Ваши вопросы">
        <p className="faq-layer-1" data-node-id="1096:17838">
          ваши
        </p>
        <p className="faq-layer-2" data-node-id="1096:17839">
          вопросы
        </p>
        <Accordion />
    </section>
  );
}
